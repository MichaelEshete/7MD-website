'use strict';
// Vercel entry point: the whole Express app runs as one serverless function.
// Static files (the built React app in client/dist) are served by Vercel's CDN; everything else comes here.
const { waitUntil } = require('@vercel/functions');
const config = require('../server/config');
const db = require('../server/db');
const mailer = require('../server/mail');
const { createApp } = require('../server/app');

const mail = mailer.create(config.mail);
const app = createApp({ config, db, mail, defer: waitUntil });

// One MongoDB connection per warm function instance, reused across requests.
let connecting = null;
function ensureDb() {
  if (db.isUp()) return Promise.resolve();
  // A connection made earlier reconnects by itself; the /api routes wait for it (db.waitUntilUp).
  if (!connecting) connecting = db.connect(config.mongoUri).catch((e) => { connecting = null; throw e; });
  return connecting;
}

module.exports = async (req, res) => {
  try {
    await ensureDb();
  } catch (e) {
    console.error('[db] connection failed:', e.message);
    // fall through: pages still render; the API answers 503 until MongoDB is reachable
  }
  return app(req, res);
};
