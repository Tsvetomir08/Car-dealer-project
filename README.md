# Car Dealer Management System

## Описание

Това е уеб приложение за автокъща, контейнеризирано чрез Docker и Docker Compose.

Проектът съдържа следните услуги:

* Frontend (HTML, CSS, JavaScript)
* Backend (Node.js, Express)
* MySQL Database
* phpMyAdmin

## Структура на проекта

```text
car-dealer-project/
│
├── backend/
│   ├── package.json
│   ├── server.js
│   └── Dockerfile
│
├── frontend/
│   ├── index.html
│   └── Dockerfile
│
├── compose.yml
└── README.md
```

## Стартиране

Изпълнете следната команда:

```bash
docker compose up --build
```

## Достъп до услугите

Frontend:

```text
http://localhost:8080
```

Backend API:

```text
http://localhost:3000/cars
```

phpMyAdmin:

```text
http://localhost:8081
```

Потребител:

```text
root
```

Парола:

```text
rootpassword
```

## Комуникация между услугите

Frontend комуникира с Backend чрез HTTP заявки.

Backend комуникира с MySQL базата данни чрез Docker мрежата, създадена автоматично от Docker Compose.

phpMyAdmin се свързва директно към MySQL контейнера за управление на базата данни.

## Използвани технологии

* Docker
* Docker Compose
* Node.js
* Express
* MySQL
* phpMyAdmin
* HTML
* CSS
* JavaScript
