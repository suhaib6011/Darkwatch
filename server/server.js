const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let keywords = [];
let findings = [];

// Add keyword
app.post('/add-keyword', (req, res) => {
  const { keyword } = req.body;
  if(keyword) {
    keywords.push(keyword);
    return res.json({ message: 'Keyword added!' });
  }
  res.status(400).json({ message: 'Keyword missing!' });
});

// Get findings
app.get('/findings', (req, res) => {
  return res.json(findings);
});

// Mock scanner push (for testing)
app.post('/mock-findings', (req, res) => {
  const { keyword, snippet } = req.body;
  if(keyword && snippet) {
    findings.push({ keyword, snippet });
    return res.json({ message: 'Finding added!' });
  }
  res.status(400).json({ message: 'Missing data!' });
});

app.listen(3000, () => console.log('Server running on port 3000'));