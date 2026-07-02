<img width="1240" height="963" alt="FSL1" src="https://github.com/user-attachments/assets/91b6dfe8-2105-4190-ac3c-60127a748754" />


# Simple To-Do List App

A lightweight task manager built with Node.js and Express for the backend and plain HTML/CSS/JavaScript for the frontend.

## Features

- Add new tasks
- Edit existing tasks
- Delete tasks
- Set priority, due date, and mark tasks as important
- Simple JSON API with Express
- Static frontend served from `public/`

## Project structure

- `server.js` — Express backend and API routes
- `public/index.html` — frontend markup
- `public/styles.css` — frontend styles
- `public/script.js` — frontend client logic
- `package.json` — npm scripts and dependencies

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Start the application:

```bash
npm run dev
```

3. Open the app in your browser:

```text
http://localhost:3000
```

## API endpoints

- `GET /api/tasks` — list all tasks
- `POST /api/tasks` — create a new task
- `PUT /api/tasks/:id` — update a task
- `DELETE /api/tasks/:id` — delete a task

## Notes

- The app uses in-memory storage, so tasks are reset when the server restarts.
- The frontend and backend are both contained in this repo.
