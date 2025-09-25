const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  blogId: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog', required: true },
  reason: { type: String, required: true },
  reportedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Report || mongoose.model('Report', reportSchema);
