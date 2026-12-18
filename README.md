# Issue Tracker (MERN)

A simple bug and task tracker built with MongoDB, Express, React and Node.js for the Frigga Cloud Software Developer Intern assessment.

## Problem statement
Small teams often track bugs and tasks in chat messages or spreadsheets, so work gets lost and nobody is sure of the status. Issue Tracker gives them one place to log, assign, filter and update issues.

## Features
- Create, view, edit and delete issues
- Fields: title, description, priority (Low/Medium/High), status (Open/In Progress/Done), assignee
- Filter by status and priority, search by title
- Clear active search and filters
- Filter-aware empty states
- Dashboard counts by status
- Validation on frontend and backend, clear error messages
- Responsive layout

## Tech stack
React (Vite) · CSS · Axios · Node.js · Express.js · MongoDB · Mongoose

## Architecture
```
React (Vite)  --Axios/JSON-->  Express REST API  --Mongoose-->  MongoDB
```
Routes → validation middleware → controllers → Mongoose model; errors go to one central error handler.

## Folder structure
```
server/  app.js, server.js, config/, models/, controllers/, routes/, middleware/, tests/
client/  src/{api, components, App.jsx, styles.css}
```

## Installation
Requirements: Node 18+, MongoDB (local or Atlas).
```bash
git clone <your-repo-url> && cd issue-tracker

# backend
cd server
npm install
cp .env.example .env      # set MONGO_URI
npm run dev               # http://localhost:5000

# frontend (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

## Environment variables
| File | Variable | Example |
|---|---|---|
| server/.env | PORT | 5000 |
| server/.env | MONGO_URI | Set privately in `server/.env`; do not commit it |
| server/.env | CLIENT_URL | http://localhost:5173 |
| client/.env (optional) | VITE_API_URL | http://localhost:5000/api |

## API documentation
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | /issues?status=&priority=&search= | List issues (newest first) |
| GET | /issues/stats/summary | Counts per status |
| GET | /issues/:id | Get one issue |
| POST | /issues | Create issue (title required) |
| PUT | /issues/:id | Update issue |
| DELETE | /issues/:id | Delete issue |

Example `POST /issues`:
```json
{ "title": "Login button not working", "description": "Nothing happens on click", "priority": "High", "assignee": "Asha" }
```
Error responses look like `{ "message": "Validation failed", "errors": ["Title is required and must be 3-100 characters"] }` with status 400 (invalid input/id), 404 (not found) or 500.

## Testing
Results recorded on 2026-12-18:

| Test | Result |
|---|---|
| Automated validation (`cd server && npm run test:validation`) | PASS — 10/10 checks |
| Live API checks | PASS — 27/27 via Node `fetch`/PowerShell; these were not Postman results |
| Client build | PASS |
| Browser checks for Code0 Clear filters and empty-state changes | PENDING — confirmation not supplied |
| Postman GUI endpoint testing | NOT USED — its URL editor would not accept requests; no result below is a Postman result |

## Troubleshooting
- **MongoDB connection failure:** Confirm MongoDB is available and `MONGO_URI` is configured privately in `server/.env`.
- **CORS using `127.0.0.1`:** Open the frontend at `http://localhost:5173`; `127.0.0.1` is blocked by CORS in this setup.
- **Port 5000 is already in use:** Set `PORT` in `server/.env` to an available port, then update `VITE_API_URL` in `client/.env` to use that backend port.
- **Frontend says it cannot reach the server:** Confirm the backend is running and `VITE_API_URL` in `client/.env` points to the backend API.

## Screenshots
![Home with issues](docs/01-home-with-issues.png)

![Edit issue form](docs/02-edit-form.png)

![Filtered issue board](docs/03-filtered-board.png)

![Mobile view](docs/04-mobile-view.png)

![Done-status filter empty state](docs/05-done-filter-empty-state.png)

![Title search result](docs/06-title-search-result.png)

Postman response screenshots are not included because the Postman GUI would not accept requests on my machine. The same endpoints were tested by script (PowerShell / Node fetch), and a Postman collection is provided in `docs/postman/` for anyone who wants to run it.

## Code0 development activities
Code0 is shown as CodeZero in VS Code and was used with the Copilot provider. The five recorded activities below are separate from other AI tool use. Detailed records are also in [docs/CODE0_ACTIVITIES.md](docs/CODE0_ACTIVITIES.md).

### Activity 1 — Clear filters
- **Task performed:** Add a conditional button that clears search, status, and priority filters.
- **Prompt given to Code0:** “In this MERN project, the React client is in client/src. The Filters component (components/Filters.jsx) has a search box, a status dropdown and a priority dropdown, and App.jsx holds the filters state. Add a "Clear filters" button to Filters.jsx that resets all three filters to empty. Show the button only when at least one filter is set. Keep the existing plain CSS style in styles.css, and do not add any libraries. Show me the changes to each file.”
- **How Code0 assisted:** After an initial “Not authenticated” response, the prompt was repeated. Code0 updated `Filters.jsx` and `styles.css` and reported: “Added a Clear filters button that appears when search, status, or priority is set and resets all three values. `App.jsx` needed no changes because its existing `onChange` setter already handles the reset. The client build passes.”
- **What I independently verified:** Browser test — **pending** (YES/NO not supplied).
- **Final result:** Implemented according to the transcript; Code0 reported a passing client build. Browser verification remains pending.

### Activity 2 — Validation review
- **Task performed:** Review Express/Mongoose input checks; review only, no code changes.
- **Prompt given to Code0:** “Review server/middleware/validate.js and server/models/Issue.js in this Express/Mongoose project. List any missing or weak input checks (for example wrong data types, extra fields, very long input) and explain each in one or two lines. Do not change any code yet.”
- **How Code0 assisted:** Reported that empty PUT and non-object bodies are not checked; unknown fields are ignored; description and assignee length checks happen before trimming; and Mongoose may cast non-strings if middleware is bypassed.
- **What I independently verified:** Whether the findings were accepted or ignored — **pending**.
- **Final result:** Review findings recorded; no code changed. Acceptance/disposition is pending.

### Activity 3 — Troubleshooting draft
- **Task performed:** Draft four README troubleshooting items using the named project files.
- **Prompt given to Code0:** “Read README.md, server/app.js and server/.env.example in this project. Draft a short "Troubleshooting" section for the README with 4 common problems and fixes: MongoDB connection failure, CORS error when opening the app via 127.0.0.1 instead of localhost, port 5000 already in use, and the frontend showing a "cannot reach the server" message. Base it only on what is in these files and do not invent features.”
- **How Code0 assisted:** Drafted fixes for MongoDB configuration, the CORS origin, port conflict, and the frontend API URL. The author corrected the port item to also mention updating `VITE_API_URL` in `client/.env`.
- **What I independently verified:** Runtime verification of the troubleshooting steps — **pending**.
- **Final result:** Four troubleshooting items are included above; the port item mentions both `PORT` and `VITE_API_URL`.

### Activity 4 — Filter-aware empty state
- **Task performed:** Show different empty-state messages depending on whether filters are active.
- **Prompt given to Code0:** “In client/src/components/IssueList.jsx, improve the empty state: if filters are active, show "No issues match your filters", otherwise show "No issues yet. Add your first issue." Pass whatever prop is needed from App.jsx. Keep the styling consistent with styles.css.”
- **How Code0 assisted:** Code0 reported: “Updated the empty state: it now shows ‘No issues match your filters’ when filters are active, and ‘No issues yet. Add your first issue.’ otherwise. `App.jsx` passes the active-filter state to `IssueList`; the existing `.empty-state` styling is unchanged. The client build passes.”
- **What I independently verified:** Browser test — **pending** (YES/NO not supplied).
- **Final result:** Implemented according to the transcript; Code0 reported a passing client build. Browser verification remains pending.

### Activity 5 — Sort option (blocked)
- **Task performed:** Plan an optional newest/oldest sort for the issues API and UI.
- **Prompt given to Code0:** “In this MERN project, GET /api/issues in server/controllers/issueController.js always sorts by newest first. Add an optional query parameter "sort" that accepts "newest" (default) or "oldest" and sorts by createdAt accordingly. Ignore any other value and fall back to newest. Then add a small sort dropdown to client/src/components/Filters.jsx and pass the value through App.jsx to the API call in client/src/api/issues.js. Keep the code simple and add no libraries.”
- **How Code0 assisted:** Prepared a plan, which was approved. When the task ran, Code0 reported: “None of the repositories this plan names are checked out here (issue-tracker), so there is nothing to edit.” The build/implementation step was blocked.
- **What I independently verified:** The sort option was **not implemented**; no sort-specific build or test result was reported.
- **Final result:** Blocked attempt, not a feature. Sorting remains unimplemented.

### Other AI tools
Claude, ChatGPT, and Copilot were also used for planning, UI, and documentation. These uses are separate from the Code0 activities above.

## Known limitations
- No authentication or user accounts
- No pagination
- Not deployed
- Open the app at `http://localhost:5173`; `127.0.0.1` is blocked by CORS in this setup
- The newest/oldest sort option was planned but not implemented

## Author
Thenipalli Kiran Kumar
