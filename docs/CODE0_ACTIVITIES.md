# CodeZero Activity Report

## Introduction

During the development of my MERN Stack project, I used CodeZero (Code0 in VS Code) with the GitHub Copilot provider to assist me with implementing features, reviewing code, improving documentation, and planning enhancements.

I provided specific prompts, reviewed the generated changes, and incorporated the relevant outputs into my project. The following sections describe the activities I performed using CodeZero.

## Activity 1: Implementing a Clear Filters Feature

**Objective:** Add a button to reset all active filters in the application.

**Work Performed:**

I worked on the filtering functionality in the React frontend, specifically `client/src/components/Filters.jsx`.

I instructed CodeZero to:
- Add a Clear Filters button.
- Reset the search field, status dropdown, and priority dropdown.
- Display the button only when at least one filter is active.
- Maintain the existing CSS design without introducing additional libraries.

**Implementation:**

I used CodeZero to modify `Filters.jsx` and `styles.css`. After reviewing the implementation, I confirmed that the existing state management in `App.jsx` was sufficient, so no additional changes were necessary there.

**Outcome:** The Clear Filters feature was implemented successfully. The client build passed.

## Activity 2: Reviewing Input Validation

**Objective:** Identify weaknesses in the backend input validation mechanism.

**Work Performed:**

I used CodeZero to review the following files:
- `server/middleware/validate.js`
- `server/models/Issue.js`

I specifically asked it to identify missing or weak validations without modifying the source code.

**Issues Identified:**

1. Empty request bodies and invalid non-object request bodies were not explicitly handled.
2. Unexpected fields were silently ignored instead of being rejected.
3. Description and assignee length validations were performed before trimming whitespace.
4. Mongoose type casting could potentially allow invalid data types if middleware validation was bypassed.

**Outcome:** I completed a backend validation review and identified four potential improvements. No code was modified during this activity.

## Activity 3: Improving README Documentation

**Objective:** Add a troubleshooting section to improve project documentation.

**Work Performed:**

I asked CodeZero to examine:
- `README.md`
- `server/app.js`
- `server/.env.example`

Based on these files, I prepared a troubleshooting section covering four common application issues.

**Topics Covered:**

1. **MongoDB Connection Failure:** Explained how to check the MongoDB connection configuration.
2. **CORS Errors:** Explained the importance of using the correct `localhost` origin instead of `127.0.0.1`.
3. **Port 5000 Already in Use:** Included guidance on resolving port conflicts and updating the relevant environment configuration.
4. **Frontend Cannot Reach Server:** Explained how to verify the frontend API URL.

During my review, I also updated the port-conflict instructions to include the `VITE_API_URL` setting in `client/.env`.

**Outcome:** I added four troubleshooting entries to the README to make the project easier to configure and debug.

## Activity 4: Implementing a Filter-Aware Empty State

**Objective:** Improve the user experience when the issue list contains no results.

**Work Performed:**

I used CodeZero to update `client/src/components/IssueList.jsx` and pass the required filter information from `App.jsx`.

I implemented two different empty-state messages:

- When filters are active: "No issues match your filters".
- When no filters are active: "No issues yet. Add your first issue."

I retained the existing `.empty-state` CSS styling to maintain consistency across the application.

**Outcome:** The issue list now displays context-aware messages depending on the active filter state. The client build passed successfully.

## Activity 5: Planning an Optional Sorting Feature

**Objective:** Introduce an optional sorting mechanism for issues based on creation date.

**Work Performed:**

I used CodeZero to plan a feature that would allow users to sort issues using two options:

- Newest First (default).
- Oldest First.

The proposed implementation involved:
- Updating the GET `/api/issues` endpoint in `server/controllers/issueController.js`.
- Adding a `sort` query parameter.
- Sorting issues using the `createdAt` field.
- Adding a sorting dropdown to `Filters.jsx`.
- Passing the selected sorting option through `App.jsx` and `client/src/api/issues.js`.

CodeZero generated an implementation plan, which I approved. However, during execution, it reported that the required repository (`issue-tracker`) was not checked out in its working environment.

**Outcome:** I completed the feature planning, but implementation could not proceed because the repository was unavailable. The sorting functionality remains pending.

## Other AI Tools Used

Apart from CodeZero, I also used the following AI tools during the project:

- **Claude:** Assisted with project planning, development, and problem-solving.
- **ChatGPT:** Helped with technical explanations, implementation guidance, and reviewing requirements.
- **GitHub Copilot:** Provided additional coding assistance.

These tools were used separately from the five activities documented above.

## Conclusion

Through these activities, I used CodeZero as an AI-assisted development tool to improve my MERN Stack project.

I worked on frontend functionality, backend validation analysis, README documentation, and feature planning. I also reviewed the generated code and identified areas requiring further improvements.

These activities helped me understand how AI coding assistants can support software development, reduce repetitive work, identify potential issues, and improve project documentation.

**Overall, I completed four development and review activities and one feature-planning activity. The optional sorting feature remains pending due to a repository access issue.**