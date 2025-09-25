const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

router.get('/blog/:blogId', commentController.getCommentsByBlog);
router.post('/', commentController.addComment);
router.delete('/:id', commentController.deleteComment);

module.exports = router;
