'use strict';
const express = require('express');
const { Enquiry } = require('../models/Enquiry');
const { rateLimiter } = require('../util');
const { interests: INTERESTS, limits: LIMITS } = require('../../shared/enquiry.json');

const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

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

function wantsJson(req) {
  return req.is('application/json') || (req.get('accept') || '').includes('application/json');
}

/** JSON for the React form; a redirect for a plain form post (no JavaScript). */
function reply(req, res, status, payload) {
  if (wantsJson(req)) return res.status(status).json(payload);
  if (payload.ok) return res.redirect(303, '/thanks');
  const msg = payload.errors ? Object.values(payload.errors).join(' ') : payload.error;
  return res.status(status).type('text').send(`Your enquiry was not sent: ${msg} Please go back and try again.`);
}

module.exports = function enquiriesRouter({ config, mail, log = console, defer = () => {} }) {
  const r = express.Router();
  const limiter = rateLimiter(config.rateLimit, (req, res) =>
    reply(req, res, 429, { ok: false, error: 'Too many enquiries from this connection. Please try again later.' }));

  r.post('/',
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

      let doc;
      try {
        doc = await Enquiry.create({
          ...data,
          org: data.org || undefined,
          page: data.page || undefined,
          ip: req.ip,
          userAgent: (req.get('user-agent') || '').slice(0, 300) || undefined,
        });
      } catch (e) {
        log.error('[enquiries] insert failed', e);
        return reply(req, res, 500, { ok: false, error: 'We could not save your enquiry. Please try again shortly.' });
      }

      reply(req, res, 201, { ok: true, id: String(doc._id), ref: doc.ref });

      // Notify after responding so a slow SMTP server never delays the visitor.
      if (mail.enabled) {
        defer(mail.notify({ id: doc.ref, ...data })
          .then(() => Enquiry.updateOne({ _id: doc._id }, { $set: { notified: true } }))
          .catch((e) => log.error(`[mail] notification for enquiry #${doc.ref} failed:`, e.message)));
      }
    });

  return r;
};

module.exports.validate = validate;
