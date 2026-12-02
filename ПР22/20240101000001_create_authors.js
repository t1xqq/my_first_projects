exports.up = async function (knex) {
  await knex.schema.createTable('authors', (t) => {
    t.increments('id').primary();
    t.string('name').notNullable();
    t.string('email').unique();
    t.text('bio');
    t.timestamps(true, true); // created_at, updated_at
  });
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists('authors');
};