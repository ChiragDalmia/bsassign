# Task Tracker — MERN Stack Assignment

A full-stack Task Tracker web application built with MongoDB, Express.js, React, and Node.js.

---

## Features

**Mandatory**
- Create, View, Update, Delete tasks (full CRUD)
- Form validation on both client and server
- RESTful API (Express.js)
- MongoDB integration (Mongoose)
- Responsive UI (desktop, tablet, mobile)
- Dynamic updates without page refresh

**Bonus Enhancements**
- Filter tasks by status and priority
- Sort tasks by date or title
- Search tasks by title (debounced)
- Task completion toggle (click the checkbox)
- Success / error toast notifications
- Two-step delete confirmation (prevents accidents)
- Priority colour-coded task cards
- Environment variable configuration

---

## Project Structure

```
bsassign/
├── server/                  # Express + Node.js backend
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js          # Mongoose schema
│   ├── routes/
│   │   └── taskRoutes.js    # Route definitions + validation rules
│   ├── server.js            # App entry point
│   └── .env                 # Environment variables (not committed)
│
└── client/                  # React + Vite frontend
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm.jsx
    │   │   ├── TaskList.jsx
    │   │   ├── TaskItem.jsx
    │   │   ├── FilterBar.jsx
    │   │   └── Notification.jsx
    │   ├── hooks/
    │   │   └── useNotification.js
    │   ├── services/
    │   │   └── taskService.js   # Axios API calls
    │   ├── styles/
    │   │   └── global.css
    │   ├── App.jsx
    │   └── main.jsx
    └── .env                 # Frontend env variables
```

---

## API Endpoints

| Method | Endpoint          | Description              |
|--------|-------------------|--------------------------|
| GET    | /api/tasks        | Get all tasks (+ filters)|
| GET    | /api/tasks/:id    | Get a single task        |
| POST   | /api/tasks        | Create a new task        |
| PUT    | /api/tasks/:id    | Update a task            |
| DELETE | /api/tasks/:id    | Delete a task            |
| GET    | /api/health       | Server health check      |

**Query parameters for GET /api/tasks:**
- `status` — pending | in-progress | completed
- `priority` — low | medium | high
- `sort` — newest | oldest | title-asc | title-desc
- `search` — partial title match (case-insensitive)

---

## Getting Started

### Prerequisites
- Node.js v18+
- A MongoDB connection string (MongoDB Atlas free tier works)

### 1. Backend setup

```bash
cd server
npm install
```

Edit `server/.env` and replace the placeholder with your actual MongoDB URI:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/task-tracker?retryWrites=true&w=majority
NODE_ENV=development
```

Start the server:
```bash
npm run dev        # development (nodemon)
npm start          # production
```

Server runs on **http://localhost:5000**

### 2. Frontend setup

```bash
cd client
npm install
```

`client/.env` is pre-configured for local development:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the dev server:
```bash
npm run dev
```

App runs on **http://localhost:3000**

---

## Deployment

### Backend — Render (free tier)

1. Push the `server/` folder to a GitHub repository.
2. Create a new **Web Service** on [render.com](https://render.com).
3. Set **Root Directory** to `server`.
4. Set **Build Command** to `npm install`.
5. Set **Start Command** to `node server.js`.
6. Add environment variables (`MONGO_URI`, `PORT`, `NODE_ENV=production`).
7. Deploy — Render gives you a public URL like `https://task-tracker-api.onrender.com`.

### Frontend — Vercel (free tier)

1. Push the `client/` folder to GitHub.
2. Import the repository on [vercel.com](https://vercel.com).
3. Set **Root Directory** to `client`.
4. Add environment variable:
   ```
   VITE_API_URL=https://task-tracker-api.onrender.com/api
   ```
5. Deploy — Vercel gives you a public URL like `https://task-tracker.vercel.app`.

---

## Task Model

```js
{
  title:       String  (required, 2–100 chars)
  description: String  (optional, max 500 chars)
  status:      'pending' | 'in-progress' | 'completed'  (default: 'pending')
  priority:    'low' | 'medium' | 'high'               (default: 'medium')
  createdAt:   Date    (auto)
  updatedAt:   Date    (auto)
}
```

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Vite, Axios             |
| Backend   | Node.js, Express 4, express-validator |
| Database  | MongoDB (Mongoose ODM)            |
| Hosting   | Render (API) + Vercel (UI)        |
