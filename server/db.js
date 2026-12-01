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
const close = () => mongoose.disconnect();

module.exports = { connect, isUp, close };
