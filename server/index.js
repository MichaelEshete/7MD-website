'use strict';
const config = require('./config');
const db = require('./db');
const mailer = require('./mail');
const { createApp } = require('./app');
const { Enquiry } = require('./models/Enquiry');

async function main() {
  const mail = mailer.create(config.mail);
  const app = createApp({ config, db, mail });

  if (!config.admin.password) {
    console.warn('[admin] ADMIN_PASSWORD is not set: the /admin inbox is disabled.');
  }

  // Start listening straight away (the API answers 503 until MongoDB is reachable).
  const server = app.listen(config.port, config.host, () => {
    console.log(`7MD website listening on http://${config.host}:${config.port}`);
  });

  const connectWithRetry = async (attempt = 1) => {
    try {
      await db.connect(config.mongoUri);
      console.log(`[db] connected to ${config.mongoUri.replace(/\/\/[^@/]*@/, '//***@')}`);
      startPrivacyScrub();
    } catch (e) {
      const wait = Math.min(30, attempt * 2);
      console.error(`[db] could not connect (${e.message}); retrying in ${wait}s`);
      setTimeout(() => connectWithRetry(attempt + 1), wait * 1000).unref();
    }
  };
  connectWithRetry();

  // Privacy: erase visitor IP addresses and browser details once they are no longer needed for abuse control.
  function startPrivacyScrub() {
    if (config.retentionDays <= 0) return;
    const scrub = async () => {
      try {
        const n = await Enquiry.scrubOlderThan(config.retentionDays);
        if (n) console.log(`[privacy] erased IP and browser details from ${n} enquiries older than ${config.retentionDays} days.`);
      } catch (e) { console.error('[privacy] scrub failed:', e.message); }
    };
    scrub();
    setInterval(scrub, 12 * 60 * 60 * 1000).unref();
  }

  function shutdown(sig) {
    console.log(`${sig} received, shutting down.`);
    server.close(async () => { await db.close().catch(() => {}); process.exit(0); });
    setTimeout(() => process.exit(1), 10_000).unref();
  }
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

main();
