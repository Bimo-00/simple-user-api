# Simple User REST API

A simple RESTful API built with Node.js, Express.js, and MySQL.

## Features

* CRUD operations (Create, Read, Update, Delete)
* MySQL database integration
* Structured using MVC pattern

## Setup

### 1. Install dependencies:

```bash
npm install
```

### 2. Setup database:

* Import `database.sql` into MySQL

### 3. Configure `.env`:

```
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=test_db
```

### 4. Run server:

```bash
node app.js
```

## API Endpoints

* GET `/api/users`
* POST `/api/users`
* PUT `/api/users/:id`
* DELETE `/api/users/:id`
