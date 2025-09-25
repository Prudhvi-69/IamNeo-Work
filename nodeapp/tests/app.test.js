const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const Blog = require('../models/Blog');
const Comment = require('../models/Comment');
const Report = require('../models/Report');

beforeAll(async () => {
  await mongoose.connect('mongodb://localhost:27017/blogging_platform_test', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
});

beforeEach(async () => {
  await Comment.deleteMany();
  await Blog.deleteMany();
  await Report.deleteMany();
  await Blog.create({ title: 'Test Blog', content: 'This is a test blog content.', author: 'Author' });
});

afterAll(async () => {
  await mongoose.connection.close();
});

test('Get all blogs returns at least one', async () => {
  const res = await request(app).get('/api/blogs');
  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBeGreaterThanOrEqual(1);
  expect(res.body[0].title).toBe('Test Blog');
});

test('Post new blog and verify content', async () => {
  const res = await request(app)
    .post('/api/blogs')
    .send({ title: 'Posted Blog', content: 'Posted content', author: 'Author' });
  expect(res.statusCode).toBe(201);
  expect(res.body.title).toBe('Posted Blog');
  const blogs = await Blog.find();
  expect(blogs.some(b => b.title === 'Posted Blog')).toBe(true);
});

test('Add comment to blog', async () => {
  const blog = await Blog.findOne({ title: 'Test Blog' });
  const res = await request(app)
    .post('/api/comments')
    .send({ blogId: blog._id, author: 'John', content: 'Nice blog!' });
  expect(res.statusCode).toBe(201);
  expect(res.body.author).toBe('John');
  expect(res.body.blogId).toBe(blog._id.toString());
});

test('Submit report successfully', async () => {
  const blog = await Blog.findOne({ title: 'Test Blog' });
  const res = await request(app)
    .post('/api/reports')
    .send({ blogId: blog._id, reason: 'Spam content' });
  expect(res.statusCode).toBe(201);
  expect(res.body.blogId).toBe(blog._id.toString());
  expect(res.body.reason).toBe('Spam content');
});

test('Get all blogs returns empty when none exist', async () => {
  await Blog.deleteMany();
  const res = await request(app).get('/api/blogs');
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual([]);
});

test('Validate blog headers and content type', async () => {
  const res = await request(app)
    .get('/api/blogs')
    .set('Accept', 'application/json');
  expect(res.statusCode).toBe(200);
  expect(res.headers['content-type']).toMatch(/application\/json/);
});

test('Run tests using jest', async () => {
  const res = await request(app).get('/api/blogs');
  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBeGreaterThanOrEqual(1);
  expect(res.body[0].title).toBe('Test Blog');
});
