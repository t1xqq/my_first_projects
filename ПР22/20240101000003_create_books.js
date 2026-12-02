exports.up = async function (knex) {
  await knex.schema.createTable('books', (t) => {
    t.increments('id').primary();
    t.string('title').notNullable();
    t.text('description');
    t.integer('year').unsigned();
    t.integer('author_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('authors')
      .onDelete('CASCADE')   // при удалении автора книги тоже удаляются
      .onUpdate('CASCADE');
    t.integer('category_id')
      .unsigned()
      .references('id')
      .inTable('categories')
      .onDelete('SET NULL')
      .onUpdate('CASCADE');
    t.timestamps(true, true);

    // Индексы для оптимизации поиска/фильтрации
    t.index(['author_id']);
    t.index(['category_id']);
    t.index(['title']);
  });
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists('books');
};