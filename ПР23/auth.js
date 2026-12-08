
const jwt = require('jsonwebtoken');

// Проверка JWT
function authenticateToken(req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Требуется авторизация'
        });
    }

    const token = header.split(' ')[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;
        next();
    } catch (error) {
        res.status(403).json({
            message: 'Недействительный токен'
        });
    }
}

module.exports = authenticateToken;
