
require('dotenv').config();

const express = require('express');
const authRoutes = require('./routes/auth');
const authenticateToken = require('./middleware/auth');
const checkRole = require('./middleware/roles');

const app = express();

app.use(express.json());

// Главная страница
app.get('/', (req, res) => {
    res.json({ message: 'Auth API работает!' });
});

// Маршруты регистрации и входа
app.use('/api/auth', authRoutes);

// Доступ для авторизованных пользователей
app.get('/api/protected', authenticateToken, (req, res) => {
    res.json({
        message: 'Доступ разрешен',
        user: req.user
    });
});

// Доступ только для администратора
app.get(
    '/api/admin',
    authenticateToken,
    checkRole('admin'),
    (req, res) => {
        res.json({ message: 'Добро пожаловать, администратор!' });
    }
);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});
