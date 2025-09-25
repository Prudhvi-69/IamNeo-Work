const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  blogId: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog', required: true },
  reason: { type: String, required: true },
  reportedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', ReportSchema);
