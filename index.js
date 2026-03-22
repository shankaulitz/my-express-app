const express = require('express');
const path = require('path'); // Standard Node.js module for file paths
const app = express();
const port = 3000;

// 1. Logging Middleware (Keep this at the very top)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// 2. Parsers and Static Folder
app.use(express.json());
// This line allows your HTML to load automatically
app.use(express.static(path.join(__dirname, 'public'))); 

// 3. Data
const items = ['Apple', 'Banana', 'Orange'];

// 4. API Routes
app.get('/items', (req, res) => {
  res.json(items);
});

app.post('/items', (req, res) => {
  const newItem = req.body.item;
  if (newItem) {
    items.push(newItem);
  }
  res.json(items);
});

app.post('/submit', (req, res) => {
  const data = req.body;
  res.send(`Received: ${JSON.stringify(data)}`);
});

// 5. Error Handling Middleware (Keep at the very bottom)
// This is what produced the "Something broke!" message
app.use((err, req, res, next) => {
  console.error("Server Error:", err.stack);
  res.status(500).send('Something broke!');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});