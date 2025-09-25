const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

router.get('/blog/:blogId', reportController.getReportsByBlog);
router.post('/', reportController.addReport);

module.exports = router;
