const db = require('../db');

class Book {
  // Пагинация: ?page=1&limit=10
  static async findAll({ page = 1, limit = 10, search } = {}) {
    page = Number(page) || 1;
    limit = Math.min(Number(limit) || 10, 100); // защита от огромных limit
    const offset = (page - 1) * limit;

    const base = db('books')
      .leftJoin('authors', 'books.author_id', 'authors.id')
      .leftJoin('categories', 'books.category_id', 'categories.id')
      .select(
        'books.*',
        'authors.name as author_name',
        'categories.name as category_name'
      );

    if (search) {
      base.where('books.title', 'like', `%${search}%`);
    }

    const [{ total }] = await base.clone().count({ total: '*' });

    const data = await base
      .orderBy('books.id', 'asc')
      .limit(limit)
      .offset(offset);

    return {
      data,
      pagination: {
        page,
        limit,
        total: Number(total),
        pages: Math.ceil(total / limit),
      },
    };
  }

  static async findById(id) {
    return db('books')
      .leftJoin('authors', 'books.author_id', 'authors.id')
      .leftJoin('categories', 'books.category_id', 'categories.id')
      .select(
        'books.*',
        'authors.name as author_name',
        'categories.name as category_name'
      )
      .where('books.id', id)
      .first();
  }

  static async create({ title, description, year, author_id, category_id }) {
    const [id] = await db('books').insert({
      title,
      description,
      year,
      author_id,
      category_id,
    });
    return this.findById(id);
  }

  static async update(id, fields) {
    await db('books').where({ id }).update(fields);
    return this.findById(id);
  }

  static async remove(id) {
    return db('books').where({ id }).del();
  }

  // Транзакция: пример — массовое добавление книг атомарно
  static async bulkCreate(books) {
    return db.transaction(async (trx) => {
      const ids = [];
      for (const b of books) {
        const [id] = await trx('books').insert(b);
        ids.push(id);
      }
      return ids;
    });
  }
}

module.exports = Book;