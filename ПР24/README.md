# Практическая работа №24 — Интеграция фронтенда и бэкенда

## Запуск

### Бэкенд
```bash
cd backend
npm install
npm start
# http://localhost:5000
```

### Фронтенд
```bash
cd frontend
npm install
npm start
# http://localhost:3000
```

## API endpoints

| Метод | URL | Описание |
|-------|-----|----------|
| GET | `/api/health` | Проверка статуса |
| GET | `/api/items` | Список элементов |
| GET | `/api/items/:id` | Один элемент |
| POST | `/api/items` | Создать (`{title, description, completed}`) |
| PUT | `/api/items/:id` | Полное обновление |
| PATCH | `/api/items/:id` | Частичное обновление |
| DELETE | `/api/items/:id` | Удалить |

**Коды ответов:** 200/201 — успех, 400 — валидация, 404 — не найдено, 500 — ошибка сервера.

## Скриншоты
_(добавьте скриншоты работающего приложения: список, форма создания, редактирование, удаление)_

## Структура
- `backend/` — Express + CORS + in-memory модель
- `frontend/` — React + Axios + интерцепторы + обработка loading/error
- `requests.http` — коллекция тестовых запросов
- `answers.md` — ответы на вопросы