const Report = require('../models/Report');

const getReportsByBlog = async (blogId) => Report.find({ blogId });
const addReport = async (data) => Report.create(data);

module.exports = { getReportsByBlog, addReport };
