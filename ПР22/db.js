const knex = require('knex');

const db = knex({
  client: 'sqlite3',
  connection: {
    filename: './database.db',
  },
  useNullAsDefault: true,
  pool: {
    min: 1,
    max: 5,
  },
});

// Включаем внешние ключи в SQLite (по умолчанию отключены)
db.raw('PRAGMA foreign_keys = ON;').catch((err) =>
  console.error('PRAGMA error:', err)
);

module.exports = db;