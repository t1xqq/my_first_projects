const express = require('express');
const db = require('./db');
const Book = require('./models/Book');
const Author = require('./models/Author');

const app = express();
app.use(express.json());

//Обработчики ошибок
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

//BOOKS

// GET /api/books?page=1&limit=10&search=...
app.get(
  '/api/books',
  asyncHandler(async (req, res) => {
    const { page, limit, search } = req.query;
    const result = await Book.findAll({ page, limit, search });
    res.json(result);
  })
);

// GET /api/books/:id
app.get(
  '/api/books/:id',
  asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  })
);

// POST /api/books
app.post(
  '/api/books',
  asyncHandler(async (req, res) => {
    const { title, author_id } = req.body;
    if (!title || !author_id) {
      return res.status(400).json({ error: 'title and author_id are required' });
    }
    const book = await Book.create(req.body);
    res.status(201).json(book);
  })
);

// PUT /api/books/:id
app.put(
  '/api/books/:id',
  asyncHandler(async (req, res) => {
    const existing = await Book.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: 'Book not found' });
    const updated = await Book.update(req.params.id, req.body);
    res.json(updated);
  })
);

// DELETE /api/books/:id
app.delete(
  '/api/books/:id',
  asyncHandler(async (req, res) => {
    const deleted = await Book.remove(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Book not found' });
    res.status(204).send();
  })
);

//AUTHORS

app.get(
  '/api/authors',
  asyncHandler(async (req, res) => {
    res.json(await Author.findAll());
  })
);

app.get(
  '/api/authors/:id',
  asyncHandler(async (req, res) => {
    const author = await Author.findWithBooks(req.params.id);
    if (!author) return res.status(404).json({ error: 'Author not found' });
    res.json(author);
  })
);

app.post(
  '/api/authors',
  asyncHandler(async (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'name is required' });
    const author = await Author.create(req.body);
    res.status(201).json(author);
  })
);

app.put(
  '/api/authors/:id',
  asyncHandler(async (req, res) => {
    const updated = await Author.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Author not found' });
    res.json(updated);
  })
);

app.delete(
  '/api/authors/:id',
  asyncHandler(async (req, res) => {
    const deleted = await Author.remove(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Author not found' });
    res.status(204).send();
  })
);

//Централизованная обработка ошибок
app.use((err, req, res, next) => {
  console.error('DB/Server error:', err);
  // Типичные ошибки SQLite
  if (err.code === 'SQLITE_CONSTRAINT') {
    return res.status(409).json({ error: 'Constraint violation', details: err.message });
  }
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

module.exports = app;