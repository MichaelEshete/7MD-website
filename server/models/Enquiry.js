'use strict';
const mongoose = require('mongoose');
const { interests } = require('../../shared/enquiry.json');

const STATUSES = ['new', 'replied', 'archived'];

// Human-friendly running numbers (#1, #2 …) for emails and the inbox.
const Counter = mongoose.models.Counter || mongoose.model('Counter', new mongoose.Schema({
  _id: String,
  seq: { type: Number, default: 0 },
}, { versionKey: false }));

const enquirySchema = new mongoose.Schema({
  ref: { type: Number, unique: true },
  name: { type: String, required: true, trim: true },
  org: { type: String, trim: true },
  email: { type: String, required: true, trim: true },
  interest: { type: String, enum: interests, required: true },
  message: { type: String, required: true },
  page: String,
  ip: String,
  userAgent: String,
  status: { type: String, enum: STATUSES, default: 'new', index: true },
  notified: { type: Boolean, default: false },
}, { timestamps: true, versionKey: false });

enquirySchema.index({ createdAt: -1 });

enquirySchema.pre('save', async function assignRef() {
  if (!this.isNew || this.ref) return;
  const c = await Counter.findByIdAndUpdate('enquiry', { $inc: { seq: 1 } }, { new: true, upsert: true });
  this.ref = c.seq;
});

/** The fields the admin inbox sees (no IP or browser details). */
enquirySchema.methods.toAdmin = function toAdmin() {
  return {
    id: String(this._id), ref: this.ref, createdAt: this.createdAt, status: this.status,
    name: this.name, org: this.org || '', email: this.email, interest: this.interest,
    message: this.message, page: this.page || '', notified: this.notified,
  };
};

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Shared filter: optional status, optional case-insensitive text search over the visible fields. */
enquirySchema.statics.filter = function filter({ status = null, q = '' } = {}) {
  const f = {};
  if (status) f.status = status;
  const term = String(q || '').trim();
  if (term) {
    const re = new RegExp(escapeRe(term), 'i');
    f.$or = [{ name: re }, { org: re }, { email: re }, { message: re }];
  }
  return f;
};

/** Erase IP and browser details from enquiries older than `days` days. Returns rows changed. */
enquirySchema.statics.scrubOlderThan = async function scrubOlderThan(days) {
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  const r = await this.updateMany(
    { createdAt: { $lt: cutoff }, $or: [{ ip: { $exists: true } }, { userAgent: { $exists: true } }] },
    { $unset: { ip: 1, userAgent: 1 } },
  );
  return r.modifiedCount;
};

const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);

module.exports = { Enquiry, Counter, STATUSES };
