# Issue Tracker (MERN)

A simple bug and task tracker built with MongoDB, Express, React and Node.js for the Frigga Cloud Software Developer Intern assessment.

## Problem statement
Small teams often track bugs and tasks in chat messages or spreadsheets, so work gets lost and nobody is sure of the status. Issue Tracker gives them one place to log, assign, filter and update issues.

## Features
- Create, view, edit and delete issues
- Fields: title, description, priority (Low/Medium/High), status (Open/In Progress/Done), assignee
- Filter by status and priority, search by title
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
| server/.env | MONGO_URI | mongodb://127.0.0.1:27017/issue_tracker |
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
Results verified on 2026-12-18:

| Test | Result |
|---|---|
| Automated validation (`cd server && npm run test:validation`) | PASS — 10/10 checks |
| Client production build (`cd client && npm run build`) | PASS |
| MongoDB connection and `GET /health` | PASS — server logged `MongoDB connected`; health returned `200` |
| Create, read, list, filters/search, stats, update, and delete | PASS — 27/27 live HTTP assertions; valid create/update/delete returned `201`/`200`/`200` |
| Invalid inputs and missing records | PASS — malformed/invalid requests returned `400`; valid but missing IDs returned `404` |
| Browser UI end-to-end | PASS — created, edited, changed status, filtered, searched, and deleted a temporary issue; no error banner |
| Requested endpoint cases via PowerShell | PASS — health `200`, create `201`, list/get/update/stats/delete `200`, invalid title/id `400`, unused valid-looking id `404`; temporary test issue deleted. This was not a Postman run. |
| Postman GUI run | NOT VERIFIED — the system-proxy option was turned off, but the Lightweight API Client still treated its URL field as invalid and Send produced no response. No Postman endpoint results or request screenshots are claimed. |

The temporary test issue from the browser end-to-end check was deleted. Two separate demo issues were left in the configured database for screenshot capture: “Improve issue search relevance” (High/Open) and “Export issue list to CSV” (Medium/In Progress). The final database count was not rechecked after adding those demo issues.

## Screenshots
![Home with issues](docs/01-home-with-issues.png)

![Edit issue form](docs/02-edit-form.png)

![Filtered issue board](docs/03-filtered-board.png)

![Mobile view](docs/04-mobile-view.png)

![Done-status filter empty state](docs/05-done-filter-empty-state.png)

![Title search result](docs/06-title-search-result.png)

Postman request/response screenshots are not included because no Postman request returned a response.

## Code0 development activities
> To be completed by the author with real usage only. Code0 extension: https://marketplace.visualstudio.com/items?itemName=frigga.code0

### Activity 1
- **Task performed:** _
- **Prompt given to Code0:** _
- **How Code0 assisted:** _
- **What I independently verified:** _
- **Final result:** _

(Repeat for 3–5 activities.)

## Known limitations
- No authentication or user accounts
- No pagination (fine for small teams)
- Not deployed
- No automated tests that use the database yet

## Author
Thenipalli Kiran Kumar
