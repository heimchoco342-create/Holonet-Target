const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// In-memory data store for todos
let todos = [];
let nextId = 1;

// 1. Todo Endpoints
app.get('/todos', (req, res) => {
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const todo = {
    id: nextId++,
    text: req.body.text || '',
    completed: req.body.completed || false
  };
  todos.push(todo);
  res.status(201).json(todo);
});

app.put('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  
  if (index !== -1) {
    todos[index] = { ...todos[index], ...req.body, id }; // Prevent ID change
    res.json(todos[index]);
  } else {
    res.status(404).json({ error: 'Todo not found' });
  }
});

app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  
  if (index !== -1) {
    const deleted = todos.splice(index, 1);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ error: 'Todo not found' });
  }
});

// 2. Echo Endpoint
app.post('/echo', (req, res) => {
  res.json({
    headers: req.headers,
    body: req.body
  });
});

// 3. Status Code Endpoint
app.get('/status/:code', (req, res) => {
  const code = parseInt(req.params.code);
  if (isNaN(code) || code < 100 || code > 599) {
    return res.status(400).json({ error: 'Invalid status code' });
  }
  res.status(code).end();
});

// 4. Delay Endpoint
app.get('/delay/:ms', (req, res) => {
  const ms = parseInt(req.params.ms);
  if (isNaN(ms) || ms < 0) {
    return res.status(400).json({ error: 'Invalid delay' });
  }
  
  setTimeout(() => {
    res.status(200).json({ delayed: ms });
  }, ms);
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
