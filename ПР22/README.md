# Database Practice (PR #22)

Node.js + Express + Knex + SQLite.

## Структура БД

### authors
| Поле | Тип | Описание |
|------|-----|----------|
| id | integer PK | |
| name | string NOT NULL | |
| email | string UNIQUE | |
| bio | text | |
| created_at, updated_at | datetime | |

### categories
| Поле | Тип |
|------|-----|
| id | integer PK |
| name | string UNIQUE NOT NULL |
| description | text |

### books
| Поле | Тип | Связь |
|------|-----|-------|
| id | integer PK | |
| title | string NOT NULL | |
| description | text | |
| year | integer | |
| author_id | integer NOT NULL | → authors.id (CASCADE) |
| category_id | integer | → categories.id (SET NULL) |

Связи: **authors 1—N books**, **categories 1—N books**.

## Запуск

```bash
npm install
npm run migrate
npm run seed
npm start