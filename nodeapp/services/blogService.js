const Blog = require('../models/Blog');

const getAllBlogs = async () => Blog.find();
const getBlogById = async (id) => Blog.findById(id);
const createBlog = async (data) => Blog.create(data);
const updateBlog = async (id, data) => Blog.findByIdAndUpdate(id, data, { new: true });
const deleteBlog = async (id) => Blog.findByIdAndDelete(id);

module.exports = { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog };
