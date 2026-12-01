'use strict';
const mongoose = require('mongoose');

mongoose.set('strictQuery', true);

async function connect(uri, log = console) {
  mongoose.connection.on('disconnected', () => log.warn('[db] MongoDB disconnected'));
  mongoose.connection.on('reconnected', () => log.log('[db] MongoDB reconnected'));
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
  const { Enquiry } = require('./models/Enquiry');
  await Enquiry.syncIndexes();
  return mongoose.connection;
}

const isUp = () => mongoose.connection.readyState === 1;

/**
 * Wait (up to `ms`) for the connection to be usable. After a serverless instance wakes from a pause the
 * driver briefly reports "disconnected" while it reconnects in the background; a ping nudges it along.
 */
async function waitUntilUp(ms = 8000) {
  const up = () => module.exports.isUp(); // looked up each time so tests can simulate an outage
  if (up()) return true;
  const c = mongoose.connection;
  if (c.db) c.db.admin().ping().catch(() => {});
  const until = Date.now() + ms;
  while (Date.now() < until) {
    await new Promise((r) => setTimeout(r, 100));
    if (up()) return true;
  }
  return false;
}
const close = () => mongoose.disconnect();

module.exports = { connect, isUp, waitUntilUp, close };
