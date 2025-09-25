const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const blogRouter = require('./routers/blogRouter');
const commentRouter = require('./routers/commentRouter');
const reportRouter = require('./routers/reportRouter');

const app = express();
app.use(cors());
app.use(express.json());

// Only connect if not already connected
if (mongoose.connection.readyState === 0) {
  const dbUri = process.env.NODE_ENV === 'test'
    ? 'mongodb://localhost:27017/blogging_platform_test'
    : (process.env.MONGO_URI || 'mongodb://localhost:27017/blogging_platform');
  mongoose.connect(dbUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }).catch(err => {
    console.error('MongoDB connection error:', err.message);
    if (process.env.NODE_ENV !== 'test') process.exit(1);
  });
}

app.use('/api/blogs', blogRouter);
app.use('/api/comments', commentRouter);
app.use('/api/reports', reportRouter);

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
