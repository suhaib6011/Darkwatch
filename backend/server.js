const express = require('express');
const redis = require('redis');

const app = express();
app.use(express.json());

// Redis connection
const client = redis.createClient({ url: 'redis://localhost:6379' });

client.connect().then(() => console.log("Connected to Redis"));

// Endpoint to add keyword
app.post('/add-keyword', async (req, res) => {
  const keyword = req.body.keyword;
  await client.lPush('keywords', keyword);  // Push keyword to Redis queue
  res.send(`Keyword '${keyword}' added to queue`);
});

// Start server
app.listen(3000, () => console.log("Backend running on port 3000"));