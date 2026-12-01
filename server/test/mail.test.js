'use strict';
const test = require('node:test');
const assert = require('node:assert');
const mailer = require('../mail');

const quiet = { log() {}, warn() {}, error() {} };
const enquiry = { id: 7, name: 'Abebe Kebede', org: '', email: 'abebe@example.com', interest: 'Investment', message: 'Hello', page: '/capital' };
const ej = { serviceId: 'service_x', templateId: 'template_y', publicKey: 'pub', privateKey: 'priv' };

test('EmailJS is used when its keys are set, and sends the enquiry as template params', async () => {
  const calls = [];
  const fakeFetch = async (url, init) => { calls.push({ url, body: JSON.parse(init.body) }); return { ok: true, status: 200, text: async () => 'OK' }; };
  const m = mailer.create({ emailjs: ej, host: 'smtp.example', to: 'x@example.com', from: 'y@example.com' }, quiet, fakeFetch);
  assert.strictEqual(m.provider, 'emailjs');
  assert.strictEqual(await m.notify(enquiry), true);
  const { url, body } = calls[0];
  assert.strictEqual(url, 'https://api.emailjs.com/api/v1.0/email/send');
  assert.deepStrictEqual([body.service_id, body.template_id, body.user_id, body.accessToken], ['service_x', 'template_y', 'pub', 'priv']);
  assert.strictEqual(body.template_params.ref, '7');
  assert.strictEqual(body.template_params.reply_to, 'abebe@example.com');
  assert.strictEqual(body.template_params.org, '-');
  assert.strictEqual(body.template_params.to_email, 'x@example.com');
});

test('an EmailJS error is reported, so the enquiry is not marked as notified', async () => {
  const fakeFetch = async () => ({ ok: false, status: 403, text: async () => 'API calls are disabled for non-browser applications' });
  const m = mailer.create({ emailjs: ej }, quiet, fakeFetch);
  await assert.rejects(() => m.notify(enquiry), /EmailJS answered 403: API calls are disabled/);
});

test('without EmailJS or SMTP settings, notifications are off', async () => {
  const m = mailer.create({ emailjs: {} }, quiet);
  assert.strictEqual(m.enabled, false);
  assert.strictEqual(await m.notify(enquiry), false);
});
