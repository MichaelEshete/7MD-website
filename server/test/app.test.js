'use strict';
// Runs against an in-memory MongoDB (mongodb-memory-server downloads a mongod binary the first time),
// or against TEST_MONGODB_URI when set, e.g. TEST_MONGODB_URI=mongodb://127.0.0.1:27017/7md-test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const mongoose = require('mongoose');
const db = require('../db');
const { createApp } = require('../app');
const { Enquiry } = require('../models/Enquiry');
const baseConfig = require('../config');

const quiet = { log() {}, warn() {}, error() {} };
let mongod;
let dist;

test.before(async () => {
  let uri = process.env.TEST_MONGODB_URI;
  if (!uri) {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongod = await MongoMemoryServer.create();
    uri = mongod.getUri('7md-test');
  }
  await db.connect(uri, quiet);
  // A stand-in for the built React app.
  dist = fs.mkdtempSync(path.join(os.tmpdir(), '7md-dist-'));
  fs.copyFileSync(path.join(__dirname, '../../client/index.html'), path.join(dist, 'index.html'));
  fs.mkdirSync(path.join(dist, 'assets'));
  fs.writeFileSync(path.join(dist, 'assets/mark.svg'), '<svg xmlns="http://www.w3.org/2000/svg"/>');
});

test.after(async () => {
  await mongoose.connection.dropDatabase();
  await db.close();
  if (mongod) await mongod.stop();
  fs.rmSync(dist, { recursive: true, force: true });
});

test.beforeEach(async () => {
  await mongoose.connection.db.collection('enquiries').deleteMany({});
});

async function boot(overrides = {}) {
  const config = {
    ...baseConfig, clientDist: dist, production: false, trustProxy: false, siteUrl: '',
    admin: { user: 'admin', password: 'secret', sessionSecret: 'test-secret', sessionHours: 1 },
    rateLimit: { windowMs: 60_000, max: 3 },
    ...overrides,
  };
  const sent = [];
  const mail = { enabled: true, notify: async (e) => { sent.push(e); return true; } };
  const app = createApp({ config, db, mail, log: quiet });
  const server = await new Promise((r) => { const s = app.listen(0, '127.0.0.1', () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  return { base, sent, close: () => new Promise((r) => server.close(r)) };
}

const good = { name: 'Abebe Kebede', org: 'Addis Partners', email: 'abebe@example.com', interest: 'Investment', message: 'Interested in the agribusiness phase.', page: '/capital' };
const postJson = (base, body) => fetch(`${base}/api/enquiries`, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(body) });

async function signIn(base, password = 'secret') {
  const r = await fetch(`${base}/api/admin/login`, {
    method: 'POST', headers: { 'content-type': 'application/json', origin: base }, body: JSON.stringify({ user: 'admin', password }),
  });
  const cookie = (r.headers.get('set-cookie') || '').split(';')[0];
  return { r, cookie };
}
const adminFetch = (base, cookie, p, init = {}) =>
  fetch(base + '/api/admin' + p, { ...init, headers: { cookie, origin: base, 'content-type': 'application/json', ...(init.headers || {}) } });

test('serves the React app with security headers, and 404s unknown pages', async () => {
  const t = await boot();
  try {
    for (const p of ['/', '/capital', '/roadmap', '/admin', '/assets/mark.svg', '/healthz']) {
      assert.strictEqual((await fetch(t.base + p)).status, 200, p);
    }
    const r = await fetch(t.base + '/capital');
    assert.match(r.headers.get('content-security-policy'), /default-src 'self'/);
    assert.strictEqual(r.headers.get('x-powered-by'), null);
    const html = await r.text();
    assert.match(html, /<title>Capital and shares · 7MD Corporation<\/title>/);
    assert.match(html, /<div id="root">/);

    const nf = await fetch(t.base + '/no-such-page');
    assert.strictEqual(nf.status, 404);
    assert.match(await nf.text(), /Page not found · 7MD Corporation[\s\S]*noindex/);
    // project files outside the public site are not exposed
    for (const p of ['/package.json', '/PRODUCT.md', '/server/app.js', '/.env', '/static/nope.js']) {
      const x = await fetch(t.base + p);
      assert.ok(x.status === 404 && !(await x.text()).includes('require('), p);
    }
  } finally { await t.close(); }
});

test('old .html addresses redirect to the new routes', async () => {
  const t = await boot();
  try {
    let r = await fetch(t.base + '/capital.html', { redirect: 'manual' });
    assert.strictEqual(r.status, 301);
    assert.strictEqual(r.headers.get('location'), '/capital');
    r = await fetch(t.base + '/index.html?x=1', { redirect: 'manual' });
    assert.strictEqual(r.headers.get('location'), '/?x=1');
  } finally { await t.close(); }
});

test('stores a valid enquiry and sends a notification', async () => {
  const t = await boot();
  try {
    const r = await postJson(t.base, good);
    assert.strictEqual(r.status, 201);
    const j = await r.json();
    assert.ok(j.ok && j.id && j.ref >= 1);
    await new Promise((res) => setTimeout(res, 50));
    const row = await Enquiry.findById(j.id);
    assert.strictEqual(row.email, good.email);
    assert.strictEqual(row.notified, true);
    assert.strictEqual(t.sent.length, 1);
    assert.strictEqual(t.sent[0].id, j.ref);
  } finally { await t.close(); }
});

test('rejects invalid input with field errors', async () => {
  const t = await boot();
  try {
    const r = await postJson(t.base, { ...good, email: 'nope', message: '' });
    assert.strictEqual(r.status, 422);
    const j = await r.json();
    assert.ok(j.errors.email && j.errors.message);
    assert.strictEqual(await Enquiry.countDocuments(), 0);
  } finally { await t.close(); }
});

test('honeypot submissions look successful but are dropped', async () => {
  const t = await boot();
  try {
    const r = await postJson(t.base, { ...good, website: 'http://spam.example' });
    assert.strictEqual(r.status, 201);
    assert.strictEqual(await Enquiry.countDocuments(), 0);
    assert.strictEqual(t.sent.length, 0);
  } finally { await t.close(); }
});

test('plain form posts redirect to the thank-you page', async () => {
  const t = await boot();
  try {
    const r = await fetch(`${t.base}/api/enquiries`, { method: 'POST', redirect: 'manual', body: new URLSearchParams(good) });
    assert.strictEqual(r.status, 303);
    assert.strictEqual(r.headers.get('location'), '/thanks');
  } finally { await t.close(); }
});

test('rate limits repeated submissions', async () => {
  const t = await boot();
  try {
    for (let i = 0; i < 3; i++) assert.strictEqual((await postJson(t.base, good)).status, 201);
    const r = await postJson(t.base, good);
    assert.strictEqual(r.status, 429);
    assert.ok(r.headers.get('retry-after'));
  } finally { await t.close(); }
});

test('admin sign-in, status update and CSV export', async () => {
  const t = await boot();
  try {
    assert.strictEqual((await fetch(t.base + '/api/admin/enquiries')).status, 401);
    assert.strictEqual((await signIn(t.base, 'wrong')).r.status, 401);
    const { r, cookie } = await signIn(t.base);
    assert.strictEqual(r.status, 200);
    assert.match(r.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);

    const { id } = await (await postJson(t.base, { ...good, message: '=cmd|calc' })).json();
    let list = await (await adminFetch(t.base, cookie, '/enquiries?status=new')).json();
    assert.strictEqual(list.items.length, 1);
    assert.strictEqual(list.counts.new, 1);
    assert.strictEqual(list.items[0].ip, undefined, 'IP addresses are not sent to the inbox');

    // cross-site changes are refused
    const xs = await fetch(`${t.base}/api/admin/enquiries/${id}`, { method: 'PATCH', headers: { cookie, origin: 'https://evil.example', 'content-type': 'application/json' }, body: '{"status":"replied"}' });
    assert.strictEqual(xs.status, 403);

    const up = await adminFetch(t.base, cookie, `/enquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status: 'replied' }) });
    assert.strictEqual(up.status, 200);
    list = await (await adminFetch(t.base, cookie, '/enquiries?status=replied')).json();
    assert.strictEqual(list.items[0].status, 'replied');

    const csv = await adminFetch(t.base, cookie, '/enquiries.csv');
    assert.match(csv.headers.get('content-type'), /text\/csv/);
    const body = await csv.text();
    assert.match(body, /Abebe Kebede/);
    assert.match(body, /'=cmd\|calc/, 'formula injection is neutralised');

    const out = await adminFetch(t.base, cookie, '/logout', { method: 'POST', body: '{}' });
    assert.match(out.headers.get('set-cookie'), /Max-Age=0/);
  } finally { await t.close(); }
});

test('a forged or expired session cookie is refused', async () => {
  const t = await boot();
  try {
    const exp = String(Date.now() + 3600_000);
    const r = await fetch(t.base + '/api/admin/session', { headers: { cookie: `md7_admin=${exp}.forged` } });
    assert.strictEqual(r.status, 401);
  } finally { await t.close(); }
});

test('admin is disabled without a password', async () => {
  const t = await boot({ admin: { user: 'admin', password: '', sessionSecret: '' } });
  try {
    assert.strictEqual((await fetch(t.base + '/api/admin/session')).status, 503);
  } finally { await t.close(); }
});

test('admin search, pagination and delete', async () => {
  const t = await boot({ rateLimit: { windowMs: 60_000, max: 100 } });
  try {
    for (let i = 0; i < 55; i++) await postJson(t.base, { ...good, name: `Person ${i}`, message: i === 7 ? 'Needle in a 50% haystack' : 'Hello' });
    const { cookie } = await signIn(t.base);
    let j = await (await adminFetch(t.base, cookie, '/enquiries?status=all')).json();
    assert.strictEqual(j.items.length, 50);
    assert.strictEqual(j.pages, 2);
    j = await (await adminFetch(t.base, cookie, '/enquiries?status=all&p=2')).json();
    assert.strictEqual(j.items.length, 5);

    j = await (await adminFetch(t.base, cookie, '/enquiries?status=all&q=' + encodeURIComponent('50% hay'))).json();
    assert.strictEqual(j.total, 1);
    j = await (await adminFetch(t.base, cookie, '/enquiries?status=all&q=' + encodeURIComponent('.*'))).json();
    assert.strictEqual(j.total, 0, 'search text is not a regular expression');

    const del = await adminFetch(t.base, cookie, `/enquiries/${j.items[0]?.id || '0'.repeat(24)}`, { method: 'DELETE' });
    assert.strictEqual(del.status, 404);
    const first = (await (await adminFetch(t.base, cookie, '/enquiries?status=all')).json()).items[0];
    assert.strictEqual((await adminFetch(t.base, cookie, `/enquiries/${first.id}`, { method: 'DELETE' })).status, 200);
    assert.strictEqual(await Enquiry.countDocuments(), 54);
    assert.strictEqual((await adminFetch(t.base, cookie, '/enquiries/not-an-id', { method: 'DELETE' })).status, 400);
  } finally { await t.close(); }
});

test('link previews, robots.txt and sitemap use the public origin', async () => {
  const t = await boot({ siteUrl: 'https://7md.example' });
  try {
    const html = await (await fetch(t.base + '/roadmap')).text();
    assert.match(html, /<link rel="canonical" href="https:\/\/7md\.example\/roadmap">/);
    assert.match(html, /og:url" content="https:\/\/7md\.example\/roadmap"/);
    assert.match(html, /og:image" content="https:\/\/7md\.example\/assets\/og\.png"/);
    assert.match(html, /og:title" content="Roadmap · 7MD Corporation"/);
    const robots = await (await fetch(t.base + '/robots.txt')).text();
    assert.match(robots, /Sitemap: https:\/\/7md\.example\/sitemap\.xml/);
    const sm = await (await fetch(t.base + '/sitemap.xml')).text();
    assert.match(sm, /<loc>https:\/\/7md\.example\/capital<\/loc>/);
    assert.doesNotMatch(sm, /thanks|admin/);
  } finally { await t.close(); }
});

test('without SITE_URL the request origin is used', async () => {
  const t = await boot();
  try {
    const html = await (await fetch(t.base + '/')).text();
    assert.ok(html.includes(`og:url" content="${t.base}/"`));
  } finally { await t.close(); }
});

test('IP and browser details are erased after the retention period', async () => {
  const t = await boot();
  try {
    const { id } = await (await postJson(t.base, good)).json();
    await Enquiry.collection.updateOne({ _id: new mongoose.Types.ObjectId(id) }, { $set: { createdAt: new Date(Date.now() - 100 * 86400_000) } });
    await postJson(t.base, good); // a recent one keeps its details
    assert.strictEqual(await Enquiry.scrubOlderThan(90), 1);
    const old = await Enquiry.findById(id).lean();
    assert.strictEqual(old.ip, undefined);
    assert.strictEqual(old.userAgent, undefined);
    assert.strictEqual(await Enquiry.countDocuments({ ip: { $exists: true } }), 1);
  } finally { await t.close(); }
});

test('API requests wait briefly for a dropped database connection instead of failing at once', async () => {
  const realIsUp = db.isUp;
  let up = false;
  db.isUp = () => up || false;
  const t = await boot();
  try {
    setTimeout(() => { up = true; }, 300); // the connection comes back while the request waits
    const started = Date.now();
    const r = await postJson(t.base, good);
    assert.strictEqual(r.status, 201);
    assert.ok(Date.now() - started >= 250, 'the request really waited for the connection');
  } finally { db.isUp = realIsUp; await t.close(); }
});
