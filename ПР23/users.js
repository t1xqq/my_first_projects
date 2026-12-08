
const knex = require('knex');
const config = require('../knexfile');
const bcrypt = require('bcryptjs');

const db = knex(config.development);

class User {
    // Создание пользователя
    static async create(email, password, role = 'user') {
        const password_hash = await bcrypt.hash(password, 10);

        const [id] = await db('users').insert({
            email,
            password_hash,
            role
        });

        return this.findById(id);
    }

    // Поиск по ID
    static async findById(id) {
        return db('users').where({ id }).first();
    }

    // Поиск по email
    static async findByEmail(email) {
        return db('users').where({ email }).first();
    }

    // Проверка пароля
    static async checkPassword(user, password) {
        return bcrypt.compare(password, user.password_hash);
    }

    // Обновление данных
    static async update(id, data) {
        if (data.password) {
            data.password_hash = await bcrypt.hash(data.password, 10);
            delete data.password;
        }

        data.updated_at = db.fn.now();

        await db('users').where({ id }).update(data);

        return this.findById(id);
    }
}

module.exports = User;
