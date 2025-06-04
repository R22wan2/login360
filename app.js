require('dotenv').config();
const http = require('http');
const mongoose = require('mongoose');
const Redis = require('ioredis');
const { fun1 } = require('./server');

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Redis connection
const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT
});
redis.set('hello', 'world');

const server = http.createServer((req, res) => {
  res.end('Hello, World! ' + new Date());
});

fun1();

server.listen(process.env.PORT || 3000, () => {
  console.log(`🚀 Server running at http://localhost:${process.env.PORT || 3000}`);
});