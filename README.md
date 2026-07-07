# Angular Todo — Full-Stack CRUD App

A full-stack Todo application built to learn Angular's component and RxJS patterns,
paired with the same Node.js/Express/MongoDB backend stack used in the Wallet & Ledger project.

**Stack:**
- Frontend: Angular 21 (standalone components, Signals, Reactive Forms, RxJS) + Angular Material
- Backend: Node.js, Express, Mongoose (MongoDB)

## Features
- Create, read, update, delete todos
- Toggle completed status
- Priority levels (low / medium / high)
- Filter by all / active / completed
- Inline editing
- Form validation (Angular Reactive Forms)
- Signal-based reactive state management on the frontend

## Project Structure
```
angular-todo/
├── backend/          # Express + MongoDB REST API
│   ├── models/Todo.js
│   ├── routes/todoRoutes.js
│   └── server.js
└── frontend/          # Angular application
    └── src/app/
        ├── components/
        │   ├── todo-form/    # Create form (Reactive Forms)
        │   ├── todo-item/    # Single todo row (edit/toggle/delete)
        │   └── todo-list/    # Container (fetches data, filters, wires everything)
        ├── models/todo.model.ts
        └── services/todo.service.ts   # HttpClient + RxJS + Signals
```

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env if your MongoDB URI is different (defaults to local MongoDB)
node server.js
```

Backend runs on `http://localhost:5000`. Requires a running MongoDB instance
(local `mongod`, or swap `MONGO_URI` in `.env` for a MongoDB Atlas connection string).

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:4200` and expects the backend at
`http://localhost:5000/api` (see `src/environments/environment.ts`).

## API Endpoints

| Method | Endpoint                | Description              |
|--------|--------------------------|---------------------------|
| GET    | `/api/todos`             | List all todos            |
| GET    | `/api/todos/:id`         | Get a single todo          |
| POST   | `/api/todos`             | Create a todo              |
| PUT    | `/api/todos/:id`         | Update a todo (full)       |
| PATCH  | `/api/todos/:id/toggle`  | Toggle completed status    |
| DELETE | `/api/todos/:id`         | Delete a todo              |
| GET    | `/api/health`            | Health check                |

## Angular Concepts Demonstrated
- Standalone components (no NgModules)
- Signals for reactive state (`signal`, `computed`, `input()`, `output()`)
- Reactive Forms with validators (`FormBuilder`, `Validators`)
- `HttpClient` + RxJS operators (`tap`, `catchError`, `throwError`)
- Angular Material components (form fields, buttons, checkboxes, chips, spinner)
- Dependency injection via `inject()`
- Control flow syntax (`@if`, `@for`, `@else`)
