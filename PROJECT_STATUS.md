# PROJECT_STATUS

**Project:** Issue Tracker (MERN) – Frigga Cloud Software Developer Intern assessment
**Objective:** A simple bug/task tracker where a team can create, view, edit, delete, filter and search issues.

## Current phase
Phases 1–6 (implementation and verification against the MongoDB configured in `server/.env`) are complete.
Screenshots are captured and linked in the README. Code0 activities and the GitHub push are pending. Postman GUI endpoint testing is not verified: the Lightweight API Client did not send the prepared health request, so live API results below remain explicitly attributed to Node `fetch`.

## Completed features (code written)
- Issue model (title, description, priority, status, assignee, timestamps)
- REST API: list (with filters/search), get one, create, update, delete, stats summary
- Backend input validation, invalid-id handling, 404 handler, central error handler
- React UI: responsive dashboard, stats cards, issue form (create/edit), issue cards, filters + search, status dropdown, delete confirmation, loading/empty/error states
- Docs: README, AGENT_HANDOFF, .env.example, .gitignore

## Testing status (honest)
Results verified on 2026-12-18.

| Check | Status |
|---|---|
| Validation / invalid requests (10 cases, no DB needed) – `npm run test:validation` in /server | PASS, 10/10 |
| Client production build (`npm run build`) | PASS |
| MongoDB connection | PASS — server logged `MongoDB connected` |
| Live API CRUD, filters, search, stats, invalid inputs | PASS — 27/27 HTTP assertions using Node `fetch`; not a Postman run |
| Requested endpoint cases | PASS — PowerShell fallback: health `200`, create `201`, list/get/update/stats/delete `200`, invalid title/id `400`, unused valid-looking id `404`; temporary issue deleted. Not a Postman run. |
| Browser end-to-end (frontend ↔ backend) | PASS — create/edit/status/filter/search/delete; temporary test issue removed |
| Postman GUI testing | NOT VERIFIED — system proxy was disabled, but the URL field remained invalid and GET `/health` returned no response; no Postman endpoint results or screenshots are claimed |
| Deployment | NOT DONE |

Two demo issues were left in the configured database for screenshots; the database count was not rechecked after they were added.

## Known bugs
None observed during the live API and UI checks.

## Next actions
1. Retry endpoint scenarios in Postman manually if a Postman-specific record is required; record only actual responses and capture genuine response screenshots.
2. Complete the Code0 activity section with actual usage.
3. Check `.env` and `node_modules` exclusions in a Git repository, then push to GitHub.
