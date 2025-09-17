const mongoose = require('mongoose');
const crypto = require('crypto');

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    company: { type: String, trim: true },
    notes: { type: String, trim: true },
    createdAt: { type: Date, default: Date.now }
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

contactSchema.virtual('gravatar').get(function () {
  const email = (this.email || '').trim().toLowerCase();
  const hash = crypto.createHash('md5').update(email).digest('hex');
  return `https://www.gravatar.com/avatar/${hash}?d=identicon`;
});

module.exports = mongoose.model('Contact', contactSchema);


