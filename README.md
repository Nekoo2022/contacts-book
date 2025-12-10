# Книга контактов (Контрольная работа №5)

Простое Express.js приложение, которое реализует API для хранения и управления контактами.

## Функционал

- REST API для контактов: GET, POST, PUT, DELETE
- Поддержка query-параметров (поиск по имени/городу), а также сортировки
- Валидация входных данных (middleware)
- Логирование запросов (middleware)
- Раздача статических файлов (UI) через `express.static`
- Структура: маршруты + контроллеры + middlewares

## Как запустить

Убедитесь, что установлен Node.js 18+ (для ESM модуля) и npm.

Установите зависимости:

```bash
npm install
```

Запустить в режиме разработки (с автоматической перезагрузкой):

```bash
npm run dev
```

Или запустить production:

```bash
npm start
```

Откройте http://localhost:3000 в браузере, чтобы увидеть простую UI-страницу и взаимодействовать с API.

## API

- GET /api/contacts — получить все контакты
  - Поддерживаемые query-параметры: `name`, `city`, `sort` (например, `?name=Alex`, `?city=Moscow`, `?sort=-name`)
- GET /api/contacts/:id — получить контакт по ID
- POST /api/contacts — создать контакт (body JSON: `{ name, phone, email?, city? }`)
- PUT /api/contacts/:id — обновить контакт (body JSON)
- DELETE /api/contacts/:id — удалить контакт

## Структура проекта

- `src/` — сервер и код приложения
  - `routes/contacts.js` — маршруты
  - `controllers/contactsController.js` — контроллеры
  - `middlewares/` — middleware
  - `data/contacts.json` — JSON-файл с контактами
- `public/` — статические файлы (UI)
