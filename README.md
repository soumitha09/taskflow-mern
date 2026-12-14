# TaskFlow – Personal Task Management System

TaskFlow is a full-stack task manager built with the MERN stack (MongoDB, Express.js, React, Node.js). A user can create, edit, complete, delete, filter and search personal tasks, with priorities and deadlines.

Built as the practical assessment for the Software Developer Intern position at Frigga Cloud Private Limited.

## Problem Statement

Keeping track of tasks in notes or chat messages makes it hard to see what is urgent and what is finished. TaskFlow gives one simple place to record tasks, rank them by priority, set deadlines and find them quickly.

## Features

- Add tasks with a title, description, priority (Low / Medium / High) and an optional deadline
- View all tasks, newest first, with colour-coded priority badges
- Edit any task inline, including removing its deadline
- Delete tasks, with a confirmation prompt
- Mark tasks as Completed or Pending (Reopen)
- Filter by status and by priority
- Search by title or description (case-insensitive, with a 400 ms debounce)
- Validation on both the frontend and the backend, with clear error messages

## Technologies Used

| Layer | Technology |
|---|---|
| Frontend | React (created with Vite), plain CSS |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB with Mongoose 9 |
| Tools | VS Code, Git, GitHub, MongoDB Compass, Code0 (VS Code extension) |

## Application Architecture

```
React (browser, port 5173)
   │  HTTP + JSON (fetch)
   ▼
Express API (Node.js, port 5000)
   │  Mongoose
   ▼
MongoDB (port 27017, database "taskflow", collection "tasks")
```

The frontend never talks to the database directly. All data goes through the Express API, which validates it before it reaches MongoDB.

### Project structure

```
taskflow/
├── backend/
│   ├── config/db.js                  # MongoDB connection
│   ├── controllers/taskController.js # CRUD, filter and search logic
│   ├── middleware/errorMiddleware.js # 404 and global error handler
│   ├── models/Task.js                # Mongoose schema and validation rules
│   ├── routes/taskRoutes.js          # URL to controller mapping
│   ├── .env.example                  # Required environment variables
│   └── server.js                     # App entry point
├── frontend/
│   └── src/
│       ├── api/taskApi.js            # All backend calls in one place
│       ├── components/
│       │   ├── TaskForm.jsx          # Add-task form
│       │   ├── TaskList.jsx          # Renders the list
│       │   ├── TaskItem.jsx          # One task: view, edit, complete, delete
│       │   └── FilterBar.jsx         # Search and filter controls
│       ├── App.jsx                   # Holds state and connects components
│       └── App.css
├── screenshots/
├── code0-log.md                      # Detailed Code0 usage log
└── README.md
```

### API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks. Optional query: `status`, `priority`, `search` |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Get one task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Validation and error handling

- **Schema rules (Mongoose):** title is required (max 100 characters), description max 500, priority must be Low, Medium or High, status must be Pending or Completed
- **Controller checks:** valid MongoDB id, valid date, deadline cannot be in the past when creating a task, valid filter values
- **Global error handler:** turns validation errors, bad values and malformed JSON into clear 400 responses, and unknown routes into 404. Unexpected errors return a generic 500 message and are logged on the server only
- **Search safety:** the user's search text is escaped before it is used in a regular expression

## Setup and Installation

### Prerequisites

- [Node.js](https://nodejs.org) (LTS version)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community), installed and running locally
- Git

### 1. Clone the repository

```
git clone https://github.com/soumitha09/taskflow-mern.git
cd taskflow-mern
```

### 2. Set up the backend

```
cd backend
npm install
```

Create a file named `.env` inside `backend/` (copy `.env.example`) with:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

### 3. Set up the frontend

```
cd ../frontend
npm install
```

## Running the Application

Use two terminals. Make sure MongoDB is running first.

**Terminal 1 – backend:**
```
cd backend
npm run dev
```
Expected output: `Server is running on port 5000` and `MongoDB connected successfully`.

**Terminal 2 – frontend:**
```
cd frontend
npm run dev
```
Open the link it prints (normally http://localhost:5173).

## Screenshots

| | |
|---|---|
| ![Task list](screenshots/01-task-list.png) | ![Add task validation](screenshots/02-add-task.png) |
| ![Edit task](screenshots/03-edit-task.png) | ![Filter and search](screenshots/04-filter-search.png) |

![MongoDB Compass](screenshots/05-mongodb-compass.png)

## Testing

Testing was manual. I tested each API endpoint with PowerShell (`Invoke-RestMethod`) and the browser, then ran 15 end-to-end workflows in the UI. All 15 passed.

| # | Workflow | Result |
|---|---|---|
| 1 | Create a task with all fields | Pass |
| 2 | Create a task with only a title (defaults applied) | Pass |
| 3 | Empty title rejected | Pass |
| 4 | Past deadline rejected on create | Pass |
| 5 | Mark a task complete | Pass |
| 6 | Reopen a task | Pass |
| 7 | Edit title and priority | Pass |
| 8 | Remove a deadline while editing | Pass |
| 9 | Filter by status | Pass |
| 10 | Search (case-insensitive) | Pass |
| 11 | Combined status, priority and search | Pass |
| 12 | Empty search result message | Pass |
| 13 | Delete with cancel and confirm | Pass |
| 14 | Data persists after refresh and matches MongoDB | Pass |
| 15 | Backend stopped: error message shown | Pass |

Backend validation was also checked directly: invalid priority, empty title, unknown route, past deadline, invalid status filter, and special characters in search (for example `(`).

## Known Limitations

- No login or user accounts, so there is one shared task list and no access control
- No pagination: all tasks load at once
- Search uses a regular expression match on the server, not a full-text index. There are no database indexes beyond `_id`
- Delete is permanent (no undo or soft delete)
- No optimistic concurrency control: if two people edit the same task at once, the last save wins
- Dates are stored in UTC, so a deadline may display a day off in some time zones
- The "no past deadline" rule applies only when creating a task, not when editing
- No automated tests (unit or integration)
- The API URL is hard-coded to `localhost:5000` in the frontend. Deployment would need an environment variable
- No rate limiting, HTTPS or authentication on the API
- No retry button after a failed load, no structured logging and no database backup plan

## AI Development Experience

I used the **Code0** VS Code extension for code review and analysis. I built the project step by step with guidance from a mentor, and used Code0 as a second opinion. I checked each Code0 suggestion myself before accepting or rejecting it. The full record is in [`code0-log.md`](code0-log.md).

**What I learned about using AI tools:**
- An AI tool only knows what is pasted into it. My first prompt failed because I did not include the code.
- AI summaries can describe changes that are not in the code, and can make confident but wrong claims.
- Suggestions must be judged against the project scope. Most of Code0's schema suggestions were good in general but wrong for a small single-user app.

**Limitation:** Code0's Agent mode needs the GitHub Copilot CLI, which was not installed on my machine, so I used its OpenRouter chat mode instead.

### Code0 activities

**1. Reviewing the Task schema**
- **Task:** Asked Code0 to explain my Mongoose schema and find validation gaps.
- **How Code0 helped:** It suggested user ownership, deadline validation, indexes, completion tracking, soft delete and case normalization. My first attempt failed because I had not included the code.
- **What I verified:** I compared each suggestion with the project scope. I found that a "future deadline only" rule in the model would break editing old tasks, so I validated deadlines in the controller instead.
- **Outcome:** The schema stayed unchanged. The rejected suggestions are documented as known limitations.

**2. Reviewing App.jsx**
- **Task:** Asked Code0 to review my main React component for bugs, unnecessary re-renders and bad practices.
- **How Code0 helped:** It gave a rewrite that removed the debounce timer, the stale-response guard and the reload calls after add, update and delete. It also suggested a cleaner `hasFilters` check and `role="alert"` on the error message.
- **What I verified:** Removing the reload calls would stop the list updating after add, update or delete, and removing the `ignore` flag reintroduces a race condition. Its summary also claimed a title-trim fix that is not in the code.
- **Outcome:** I rejected the rewrite and kept my version. I adopted two small improvements: the `hasFilters` expression and `role="alert"`.

**3. Finding missing limitations**
- **Task:** Asked Code0 what limitations or risks were missing from my list.
- **How Code0 helped:** It listed about 15 points, including optimistic concurrency control, HTTPS, backups and logging.
- **What I verified:** I checked each point against my code. "No server-side validation" was incorrect, because my backend validates with Mongoose rules and an error handler that I tested through API calls. It also said the search regex runs on the client, but it runs on the server inside the MongoDB query. Several points repeated limitations I already had.
- **Outcome:** I added concurrency control, HTTPS, backups, logging and retry to my limitations list, and rejected the incorrect and irrelevant points.

## Author

SOUMITHA J – 3rd-year B.Tech Information Technology student