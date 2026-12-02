exports.seed = async function (knex) {
  // Очистка в правильном порядке (сначала потомки)
  await knex('books').del();
  await knex('authors').del();
  await knex('categories').del();

  const [a1, a2, a3] = await knex('authors')
    .insert([
      { name: 'Лев Толстой', email: 'tolstoy@example.com', bio: 'Русский писатель' },
      { name: 'Фёдор Достоевский', email: 'dostoevsky@example.com', bio: 'Русский писатель' },
      { name: 'Джордж Оруэлл', email: 'orwell@example.com', bio: 'Английский писатель' },
    ])
    .returning('id')
    .then((rows) => rows.map((r) => r.id ?? r));

  const [c1, c2, c3] = await knex('categories')
    .insert([
      { name: 'Роман', description: 'Крупное прозаическое произведение' },
      { name: 'Антиутопия', description: 'Жанр литературы' },
      { name: 'Повесть', description: 'Средняя форма' },
    ])
    .returning('id')
    .then((rows) => rows.map((r) => r.id ?? r));

  await knex('books').insert([
    { title: 'Война и мир', description: 'Эпопея', year: 1869, author_id: a1, category_id: c1 },
    { title: 'Анна Каренина', description: 'Роман', year: 1877, author_id: a1, category_id: c1 },
    { title: 'Преступление и наказание', description: 'Роман', year: 1866, author_id: a2, category_id: c1 },
    { title: '1984', description: 'Антиутопия', year: 1949, author_id: a3, category_id: c2 },
    { title: 'Скотный двор', description: 'Повесть-притча', year: 1945, author_id: a3, category_id: c3 },
  ]);

  console.log('Seed data inserted');
};