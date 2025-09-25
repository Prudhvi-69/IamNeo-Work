
const request = require('supertest');

// Mock the services directly
jest.mock('../services/blogService');
jest.mock('../services/commentService');
jest.mock('../services/reportService');

// Mock mongoose connection to prevent actual database connection
const mockSchema = function(definition) {
  this.definition = definition;
  return this;
};
mockSchema.Types = {
  ObjectId: 'ObjectId'
};

jest.mock('mongoose', () => ({
  connect: jest.fn().mockResolvedValue({}),
  connection: {
    readyState: 0,
    close: jest.fn().mockResolvedValue({})
  },
  Schema: mockSchema,
  model: jest.fn().mockReturnValue({}),
  Types: {
    ObjectId: jest.fn().mockImplementation(() => '507f1f77bcf86cd799439011')
  }
}));

const app = require('../index');

beforeEach(() => {
  jest.clearAllMocks();
});

// Mock the Blog service methods
const blogService = require('../services/blogService');
const commentService = require('../services/commentService');
const reportService = require('../services/reportService');

jest.mock('../services/blogService');
jest.mock('../services/commentService');
jest.mock('../services/reportService');

// Test 1: Get all blogs
test('GET /api/blogs - should return all blogs', async () => {
  const mockBlogs = [{ _id: '1', title: 'Test Blog', content: 'Test content', author: 'Author' }];
  blogService.getAllBlogs.mockResolvedValue(mockBlogs);
  
  const res = await request(app).get('/api/blogs');
  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBe(1);
  expect(res.body[0].title).toBe('Test Blog');
});

// Test 2: Create a new blog
test('POST /api/blogs - should create a new blog', async () => {
  const blogData = { title: 'New Blog', content: 'New content', author: 'John' };
  const mockBlog = { _id: '2', ...blogData };
  blogService.createBlog.mockResolvedValue(mockBlog);
  
  const res = await request(app).post('/api/blogs').send(blogData);
  expect(res.statusCode).toBe(201);
  expect(res.body.title).toBe('New Blog');
  expect(res.body.author).toBe('John');
});

// Test 3: Get blog by ID
test('GET /api/blogs/:id - should return specific blog', async () => {
  const mockBlog = { _id: '1', title: 'Test Blog', content: 'Test content', author: 'Author' };
  blogService.getBlogById.mockResolvedValue(mockBlog);
  
  const res = await request(app).get('/api/blogs/1');
  expect(res.statusCode).toBe(200);
  expect(res.body.title).toBe('Test Blog');
});

// Test 4: Update a blog
test('PUT /api/blogs/:id - should update existing blog', async () => {
  const updateData = { title: 'Updated', content: 'Updated content', author: 'Author' };
  const mockUpdatedBlog = { _id: '1', ...updateData };
  blogService.updateBlog.mockResolvedValue(mockUpdatedBlog);
  
  const res = await request(app).put('/api/blogs/1').send(updateData);
  expect(res.statusCode).toBe(200);
  expect(res.body.title).toBe('Updated');
});

// Test 5: Delete a blog
test('DELETE /api/blogs/:id - should delete blog', async () => {
  const mockBlog = { _id: '1', title: 'To Delete', content: 'Content', author: 'Author' };
  blogService.deleteBlog.mockResolvedValue(mockBlog);
  
  const res = await request(app).delete('/api/blogs/1');
  expect(res.statusCode).toBe(200);
  expect(res.body.message).toBe('Blog deleted');
});

// Test 6: Add comment to blog
test('POST /api/comments - should add comment to blog', async () => {
  const commentData = { blogId: '1', author: 'Commenter', content: 'Great post!' };
  const mockComment = { _id: '1', ...commentData };
  commentService.addComment.mockResolvedValue(mockComment);
  
  const res = await request(app).post('/api/comments').send(commentData);
  expect(res.statusCode).toBe(201);
  expect(res.body.author).toBe('Commenter');
  expect(res.body.content).toBe('Great post!');
});

// Test 7: Get comments for a blog
test('GET /api/comments/blog/:blogId - should return comments for blog', async () => {
  const mockComments = [
    { _id: '1', blogId: '1', author: 'User1', content: 'Comment 1' },
    { _id: '2', blogId: '1', author: 'User2', content: 'Comment 2' }
  ];
  commentService.getCommentsByBlog.mockResolvedValue(mockComments);
  
  const res = await request(app).get('/api/comments/blog/1');
  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBe(2);
});

// Test 8: Submit a report
test('POST /api/reports - should submit report for blog', async () => {
  const reportData = { blogId: '1', reason: 'Inappropriate content' };
  const mockReport = { _id: '1', ...reportData };
  reportService.addReport.mockResolvedValue(mockReport);
  
  const res = await request(app).post('/api/reports').send(reportData);
  expect(res.statusCode).toBe(201);
  expect(res.body.reason).toBe('Inappropriate content');
});

// Test 9: Get reports for a blog
test('GET /api/reports/blog/:blogId - should return reports for blog', async () => {
  const mockReports = [{ _id: '1', blogId: '1', reason: 'Spam' }];
  reportService.getReportsByBlog.mockResolvedValue(mockReports);
  
  const res = await request(app).get('/api/reports/blog/1');
  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body[0].reason).toBe('Spam');
});

// Test 10: Error handling - Get non-existent blog
test('GET /api/blogs/:id - should return 404 for non-existent blog', async () => {
  blogService.getBlogById.mockResolvedValue(null);
  
  const res = await request(app).get('/api/blogs/nonexistent');
  expect(res.statusCode).toBe(404);
  expect(res.body.error).toBe('Blog not found');
});
