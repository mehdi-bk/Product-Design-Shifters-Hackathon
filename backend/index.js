const express = require('express');
const app = express();
const dotenv = require('dotenv');
const router = require('./routes');
const { dataUpdater } = require('./src/db');

dotenv.config()

if (!process.env.JCDecaux_API_KEY) {
  console.error("Error: JCDecaux_API_KEY is not set in environment variables.");
}

dataUpdater()

const port = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use('/api', router);

app.get('/', (req, res) => {
  res.json({ message: 'Cities backend is running. Use /api endpoints.' });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});