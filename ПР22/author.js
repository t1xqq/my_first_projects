const db = require('../db');

class Author {
  static async findAll() {
    return db('authors').select('*').orderBy('id', 'asc');
  }

  static async findById(id) {
    return db('authors').where({ id }).first();
  }

  // Автор вместе со своими книгами
  static async findWithBooks(id) {
    const author = await this.findById(id);
    if (!author) return null;

    const books = await db('books')
      .leftJoin('categories', 'books.category_id', 'categories.id')
      .select(
        'books.*',
        'categories.name as category_name'
      )
      .where('books.author_id', id)
      .orderBy('books.id', 'asc');

    return { ...author, books };
  }

  static async create({ name, email, bio }) {
    const [id] = await db('authors').insert({ name, email, bio });
    return this.findById(id);
  }

  static async update(id, fields) {
    await db('authors').where({ id }).update(fields);
    return this.findById(id);
  }

  static async remove(id) {
    return db('authors').where({ id }).del();
  }
}

module.exports = Author;