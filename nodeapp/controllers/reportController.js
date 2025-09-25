const reportService = require('../services/reportService');

exports.getReportsByBlog = async (req, res) => {
  try {
    const reports = await reportService.getReportsByBlog(req.params.blogId);
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addReport = async (req, res) => {
  try {
    const report = await reportService.addReport(req.body);
    res.status(201).json(report);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
