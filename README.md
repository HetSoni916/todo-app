# Groovy Todo

A production-quality full-stack Todo application built with **React + Vite** (frontend) and **Node.js + Express** (backend).

---

## Project Overview

Groovy Todo is a clean, responsive task manager that lets you add, edit, delete, complete, filter, and search todos — with a modern UI, proper error handling, and a well-structured codebase ready to scale.

---

## Features

- ✅ Add, edit, and delete todos
- ✔️ Mark todos as complete / incomplete
- 🔍 Search todos in real time
- 🗂️ Filter by All / Active / Completed (with counts)
- ⚠️ Form validation (empty & length checks)
- 🌀 Loading spinner while fetching
- 🚨 Error banner on API failures
- 🌗 Automatic dark mode (respects OS preference)
- 📱 Fully responsive (mobile-friendly)

---

## Project Structure

```
todo-app/
├── backend/
│   ├── controllers/
│   │   └── todoController.js   ← Route handler logic (CRUD)
│   ├── middleware/
│   │   └── errorHandler.js     ← Centralized error handler
│   ├── models/
│   │   └── todoStore.js        ← In-memory data store
│   ├── routes/
│   │   └── todoRoutes.js       ← Express router
│   ├── package.json
│   └── server.js               ← App entry point
│
└── frontend/
    └── src/
        ├── api/
        │   └── todoApi.js        ← All fetch calls in one place
        ├── components/
        │   ├── FilterBar.jsx     ← Filter tabs + search input
        │   ├── TodoForm.jsx      ← Add / edit form with validation
        │   ├── TodoItem.jsx      ← Single todo row
        │   └── TodoList.jsx      ← List + empty state
        ├── hooks/
        │   └── useTodos.js       ← All state & async logic
        ├── App.jsx               ← Root layout
        ├── index.css             ← Complete design system
        └── main.jsx              ← Vite entry point
```

---

## Installation & Running

### Prerequisites

- Node.js 18+
- npm 9+

### Backend

```bash
cd backend
npm install
npm run dev
```

API server starts at **http://localhost:3001**

### Frontend

```bash
cd frontend
npm install
npm run dev
```

UI starts at **http://localhost:5173**

> Both servers must be running at the same time.

---

## API Endpoints

| Method | Endpoint      | Body                          | Description              |
|--------|---------------|-------------------------------|--------------------------|
| GET    | /todos        | —                             | Get all todos            |
| POST   | /todos        | `{ "text": "..." }`           | Create a new todo        |
| PUT    | /todos/:id    | `{ "text"?, "completed"? }`   | Update text or status    |
| DELETE | /todos/:id    | —                             | Delete a todo            |

### Example — Create a Todo

```bash
curl -X POST http://localhost:3001/todos \
  -H "Content-Type: application/json" \
  -d '{"text": "Learn Groovy"}'
```

### Example — Mark as Complete

```bash
curl -X PUT http://localhost:3001/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

---

## Future Improvements

- [ ] Persist todos with a database (MongoDB / PostgreSQL)
- [ ] User authentication (JWT)
- [ ] Drag-and-drop reordering
- [ ] Due dates and priority levels
- [ ] Todo categories / tags
- [ ] Bulk actions (delete all completed)
- [ ] PWA support (offline-capable)
- [ ] Unit & integration tests (Vitest + Supertest)
