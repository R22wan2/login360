
# 🐳 How to Set Up a Node.js App with Docker and Hot Reload Using Nodemon (Node.js + MongoDB + Redis + Docker + Hot Reload Setup Guide)

Learn how to build a live-reloading Node.js development environment using Docker and Nodemon. This step-by-step guide helps you containerize your app, enable hot reload, and optionally integrate MongoDB and Redis for full-stack development - perfect for rapid backend development and modern DevOps workflows.

This guide shows you how to set up a Dockerized Node.js application with:

* 🔁 Hot reload using **Nodemon**
* 🛢️ MongoDB for database support
* ⚡ Redis for caching or session storage
* 🔐 `.env` file for configuration
* 🧱 `docker-compose` to orchestrate all services

---

![Image](./image.png)

---

## 📁 Project Structure

```
.
├── Dockerfile
├── docker-compose.yml
├── .env
├── app.js
├── server.js
├── package.json
├── nodemon.json
```

---

## ⚙️ Step 1: Node.js App Overview

### `app.js`

```js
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
```

### `server.js`

```js
const fun1 = () => {
  console.log('fun1');
};

module.exports = { fun1 };
```

---

## 🔁 Step 2: Hot Reload with Nodemon

### `nodemon.json`

```json
{
  "watch": ["*"],
  "ext": "js,json",
  "ignore": ["node_modules"]
}
```

---

## 📦 Step 3: package.json

```json
{
  "name": "docker-nodejs-hot-reload",
  "version": "1.0.0",
  "description": "How to Set Up a Node.js App with Docker and Hot Reload Using Nodemon (Node.js + MongoDB + Redis + Docker + Hot Reload Setup Guide)",
  "main": "app.js",
  "author": "Prashant Suthar",
  "scripts": {
    "dev": "nodemon --legacy-watch app.js"
  },
  "dependencies": {
    "dotenv": "^16.4.5",
    "ioredis": "^5.4.1",
    "mongoose": "^8.2.3"
  },
  "devDependencies": {
    "nodemon": "^3.1.10"
  }
}
```

---

## 🐳 Step 4: Dockerfile

### `Dockerfile`

```Dockerfile
FROM node:22.2.0-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

CMD ["npm", "run", "dev"]
```

---

## 🧱 Step 5: Docker Compose Setup

### `docker-compose.yml`

```yaml
version: '3.8'

services:
  node-app:
    build: .
    ports:
      - '3000:3000'
    volumes:
      - .:/usr/src/app
      - /usr/src/app/node_modules
    command: npm run dev
    env_file:
      - .env
    depends_on:
      - mongo
      - redis

  mongo:
    image: mongo
    container_name: mongodb
    ports:
      - '27017:27017'
    volumes:
      - mongo-data:/data/db

  redis:
    image: redis:7
    container_name: redis
    ports:
      - '6379:6379'
    volumes:
      - redis-data:/data

volumes:
  mongo-data:
  redis-data:
```

---

## 🌱 Step 6: Environment Variables

### `.env`

```
PORT=3000
MONGODB_URI=mongodb://mongo:27017/myapp
REDIS_HOST=redis
REDIS_PORT=6379
```

> Create this file in your project root. It allows the app to connect to MongoDB and Redis using Docker service names.

---

## 🚀 Step 7: Run the Project

```bash
docker-compose up --build
```

Visit your app at: [http://localhost:3000](http://localhost:3000)

---


## 🧼 To Clean Up

```bash
docker-compose down
```



## ✅ Summary

| Feature     | Description                      |
| ----------- | -------------------------------- |
| 🐳 Docker   | Containerizes the app + services |
| 🔁 Nodemon  | Hot reloads on code change       |
| 🛢️ MongoDB | Built-in database container      |
| ⚡ Redis     | Built-in cache/session container |
| 📦 dotenv   | Easy `.env` configuration        |

---

## 🙋‍♂️ Need Help with AI/ML Projects?

If you’re working on something cool in AI or building a product and need expert help:

👉 [Connect on LinkedIn](https://www.linkedin.com/in/prashantsuthar1/)

👉 Follow me on Medium for more developer + AI content


Stay tuned and keep coding! 👨‍💻👩‍💻
