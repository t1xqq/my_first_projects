const express = require('express');

const app = express();
const PORT = 3000;

// Middleware для парсинга JSON
app.use(express.json());

// ---------- Логирование запросов (Задание 3.3) ----------
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms} ms)`);
  });
  next();
});

// ---------- "База данных" в памяти ----------
let books = [];
let nextId = 1;

// Пример структуры книги:
// {
//   id, title, author, year, isbn, genre,
//   available, createdAt, updatedAt
// }

// ---------- Вспомогательные функции ----------
function findBookIndex(id) {
  return books.findIndex((b) => b.id === Number(id));
}

function validateBookPayload(body, { partial = false } = {}) {
  const errors = [];

  const required = ['title', 'author'];
  if (!partial) {
    for (const field of required) {
      if (!body[field] || typeof body[field] !== 'string' || !body[field].trim()) {
        errors.push(`Поле "${field}" обязательно и должно быть непустой строкой`);
      }
    }
  } else {
    for (const field of required) {
      if (field in body && (typeof body[field] !== 'string' || !body[field].trim())) {
        errors.push(`Поле "${field}" должно быть непустой строкой`);
      }
    }
  }

  if ('year' in body && body.year !== null) {
    if (!Number.isInteger(body.year) || body.year < 0 || body.year > new Date().getFullYear() + 1) {
      errors.push('Поле "year" должно быть целым числом в разумных пределах');
    }
  }

  if ('available' in body && typeof body.available !== 'boolean') {
    errors.push('Поле "available" должно быть boolean');
  }

  return errors;
}

function isIsbnTaken(isbn, excludeId = null) {
  if (!isbn) return false;
  return books.some((b) => b.isbn === isbn && b.id !== excludeId);
}

// ---------- GET /api/books (Задание 2.A + 3.1 пагинация) ----------
app.get('/api/books', (req, res) => {
  try {
    const { author, genre, year, page = 1, limit = 10 } = req.query;

    let result = [...books];

    if (author) {
      result = result.filter((b) =>
        b.author.toLowerCase().includes(String(author).toLowerCase())
      );
    }
    if (genre) {
      result = result.filter((b) =>
        b.genre && b.genre.toLowerCase() === String(genre).toLowerCase()
      );
    }
    if (year) {
      const y = Number(year);
      if (Number.isNaN(y)) {
        return res.status(400).json({ error: 'Параметр "year" должен быть числом' });
      }
      result = result.filter((b) => b.year === y);
    }

    // Пагинация
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    const total = result.length;
    const totalPages = Math.ceil(total / limitNum) || 1;
    const start = (pageNum - 1) * limitNum;
    const items = result.slice(start, start + limitNum);

    res.status(200).json({
      data: items,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// ---------- GET /api/books/:id ----------
app.get('/api/books/:id', (req, res) => {
  try {
    const idx = findBookIndex(req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: `Книга с id=${req.params.id} не найдена` });
    }
    res.status(200).json(books[idx]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// ---------- POST /api/books ----------
app.post('/api/books', (req, res) => {
  try {
    const errors = validateBookPayload(req.body);
    if (errors.length) {
      return res.status(400).json({ error: 'Ошибка валидации', details: errors });
    }

    const { title, author, year = null, isbn = null, genre = null, available = true } = req.body;

    if (isbn && isIsbnTaken(isbn)) {
      return res.status(409).json({ error: `Книга с ISBN "${isbn}" уже существует` });
    }

    const now = new Date().toISOString();
    const book = {
      id: nextId++,
      title: title.trim(),
      author: author.trim(),
      year,
      isbn,
      genre,
      available,
      createdAt: now,
      updatedAt: now
    };
    books.push(book);

    res.status(201)
      .location(`/api/books/${book.id}`)
      .json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// ---------- PUT /api/books/:id (полное обновление) ----------
app.put('/api/books/:id', (req, res) => {
  try {
    const idx = findBookIndex(req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: `Книга с id=${req.params.id} не найдена` });
    }

    const errors = validateBookPayload(req.body, { partial: false });
    if (errors.length) {
      return res.status(400).json({ error: 'Ошибка валидации', details: errors });
    }

    const { title, author, year = null, isbn = null, genre = null, available = true } = req.body;

    if (isbn && isIsbnTaken(isbn, books[idx].id)) {
      return res.status(409).json({ error: `Книга с ISBN "${isbn}" уже существует` });
    }

    const createdAt = books[idx].createdAt;
    books[idx] = {
      id: books[idx].id,
      title: title.trim(),
      author: author.trim(),
      year,
      isbn,
      genre,
      available,
      createdAt,
      updatedAt: new Date().toISOString()
    };

    res.status(200).json(books[idx]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// ---------- PATCH /api/books/:id (частичное обновление) ----------
app.patch('/api/books/:id', (req, res) => {
  try {
    const idx = findBookIndex(req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: `Книга с id=${req.params.id} не найдена` });
    }

    const errors = validateBookPayload(req.body, { partial: true });
    if (errors.length) {
      return res.status(400).json({ error: 'Ошибка валидации', details: errors });
    }

    if (req.body.isbn && isIsbnTaken(req.body.isbn, books[idx].id)) {
      return res.status(409).json({ error: `Книга с ISBN "${req.body.isbn}" уже существует` });
    }

    const allowed = ['title', 'author', 'year', 'isbn', 'genre', 'available'];
    for (const key of allowed) {
      if (key in req.body) {
        books[idx][key] = typeof req.body[key] === 'string' ? req.body[key].trim() : req.body[key];
      }
    }
    books[idx].updatedAt = new Date().toISOString();

    res.status(200).json(books[idx]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// ---------- DELETE /api/books/:id ----------
app.delete('/api/books/:id', (req, res) => {
  try {
    const idx = findBookIndex(req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: `Книга с id=${req.params.id} не найдена` });
    }
    const [removed] = books.splice(idx, 1);
    res.status(200).json({ message: 'Книга удалена', deleted: removed });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// ---------- 404 для неизвестных маршрутов ----------
app.use((req, res) => {
  res.status(404).json({ error: `Маршрут ${req.method} ${req.originalUrl} не найден` });
});

// ---------- Глобальный обработчик ошибок ----------
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некорректный JSON в теле запроса' });
  }
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// ---------- Запуск ----------
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});