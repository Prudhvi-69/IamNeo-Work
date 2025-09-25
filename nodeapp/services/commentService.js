const Comment = require('../models/Comment');

const getCommentsByBlog = async (blogId) => Comment.find({ blogId });
const addComment = async (data) => Comment.create(data);
const deleteComment = async (id) => Comment.findByIdAndDelete(id);

module.exports = { getCommentsByBlog, addComment, deleteComment };
