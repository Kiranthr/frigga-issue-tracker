# AGENT_HANDOFF

Read this first. You can continue the project from here without asking the owner to re-explain it.

## 1. Overview
Issue Tracker: a small MERN app to log and manage bugs/tasks. Built for the Frigga Cloud Software Developer Intern assessment (simple, beginner-friendly, interview-explainable). The owner must use the **Code0** VS Code extension for some development and document genuine usage – never fabricate it.

## 2. Stack
React 18 + Vite + plain CSS + Axios | Node.js + Express 4 (ES modules) | MongoDB + Mongoose 8. No auth, no extra libraries.

## 3. Folder structure
```
issue-tracker/
├── PROJECT_STATUS.md  AGENT_HANDOFF.md  README.md  .env.example  .gitignore
├── server/
│   ├── app.js                  Express app (middleware + routes), exported for tests
│   ├── server.js               Loads .env, connects to MongoDB, starts listening
│   ├── config/db.js            mongoose.connect(MONGO_URI)
│   ├── models/Issue.js         Mongoose schema + PRIORITIES/STATUSES constants
│   ├── controllers/issueController.js   CRUD + stats logic
│   ├── routes/issueRoutes.js   Route table
│   ├── middleware/validate.js  validateId, validateIssue
│   ├── middleware/errorHandler.js       notFound + central errorHandler
│   └── tests/validation.test.js         10 checks that need no database
└── client/
    ├── index.html, vite.config.js, package.json
    └── src/ main.jsx, App.jsx, styles.css,
            api/issues.js (Axios calls + errorMessage helper),
            components/ IssueForm, IssueList, Filters, Stats
```

## 4. Implemented
All CRUD, filters (status, priority, title search), stats summary, validation, error handling, responsive UI.

## 5. Remaining
- Run and verify against real MongoDB (local or Atlas)
- Postman collection / test evidence
- Screenshots in README (`docs/` folder exists for them)
- Owner fills the Code0 section in README with REAL activities
- Push to public GitHub repo; optional deployment (do not claim unless done)

## 6. Key files
See folder structure above. Business logic lives in `controllers/issueController.js`; request checking in `middleware/validate.js`; UI state in `client/src/App.jsx`.

## 7. API endpoints (base `http://localhost:5000/api`)
| Method | Path | Notes |
|---|---|---|
| GET | /health | `{status:"ok"}` |
| GET | /issues | optional `?status=&priority=&search=`, newest first |
| GET | /issues/stats/summary | `{Open, "In Progress", Done, total}` |
| GET | /issues/:id | 400 invalid id, 404 not found |
| POST | /issues | body: title (required, 3–100), description (≤500), priority, status, assignee (≤50) → 201 |
| PUT | /issues/:id | any subset of the same fields → updated issue |
| DELETE | /issues/:id | `{message:"Issue deleted"}` |

Errors: `{message, errors?}` with 400 (validation/bad id/bad JSON), 404, 500.

## 8. Schema (Issue)
title String required 3–100 | description String ≤500 default "" | priority enum Low/Medium/High default Medium | status enum Open/In Progress/Done default Open | assignee String ≤50 default "" | createdAt/updatedAt auto.

## 9. Environment variables
`server/.env`: PORT (5000), MONGO_URI, CLIENT_URL (http://localhost:5173).
`client/.env` (optional): VITE_API_URL (default http://localhost:5000/api).

## 10–11. Install and run
```
cd server && npm install && cp .env.example .env   # edit MONGO_URI
npm run dev                                        # http://localhost:5000
cd ../client && npm install && npm run dev         # http://localhost:5173
```
Requires Node 18+ and a running MongoDB (local `mongod` or an Atlas URI).

## 12. Current bugs
None known. DB-backed paths have never been run.

## 13. Testing completed
- `cd server && npm run test:validation` → 10/10 passed (no DB needed)
- `cd client && npm run build` → succeeded
- NOT done: anything touching MongoDB, browser testing.

## 14. Exact next steps
1. Start MongoDB, run server, hit `/api/health`; confirm "MongoDB connected" in the console.
2. Postman: create → list → get → update → delete; try filters; try bad inputs (empty title, priority "Urgent", id "123"). Record real results in PROJECT_STATUS.md.
3. Run the client, test the UI end to end, fix any bugs.
4. Take 3–4 screenshots into `docs/` and link them in README.
5. Owner supplies real Code0 activities → fill README section.
6. `git init`, confirm `.env` and `node_modules` are ignored, push to public GitHub.

## 15. Design decisions
- `app.js` separated from `server.js` so tests can start the app without a database.
- Hand-written validation (no extra library) so it is easy to explain; Mongoose schema validation is a second safety net.
- `pick()` in the controller whitelists fields so clients can't set arbitrary properties.
- Stats route is declared before `/:id` so "stats" isn't treated as an id.
- No auth by design (assessment asks for simplicity).

## 16. Unfinished code
None. Everything listed under Remaining is verification/documentation, not missing code.
