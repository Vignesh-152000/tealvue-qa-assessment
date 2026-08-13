# API Discovery Documentation

## Scope
This document records only API traffic that was actually observed in the live browser Network tab while validating the business flow below:

Dashboard
→ Projects
→ Sprint Planning
→ Task Management
→ Dashboard Project Performance

The application was already authenticated as the authorized user in the live browser session. No API endpoints were guessed, inferred, or fabricated.

## Discovery method
- Open the live TealVue site in the authenticated browser session.
- Use the Network / Developer Tools panel during navigation of the verified workflow.
- Review XHR / Fetch / WebSocket / document requests for the active authenticated session.
- Record only requests that are directly observed.

## Actual results
No API requests were observed in the browser Network tab for the verified workflow.

The live workflow pages rendered their values directly in the browser UI, and the pages themselves appeared to be served as normal app navigation without any visible authenticated API call being captured during the observed session.

Because no API requests were captured, the following fields are recorded as "Not observed" rather than guessed:

- HTTP method
- URL/path
- Request headers relevant to authentication
- Query/path parameters
- Request payload if applicable
- HTTP status code
- Response structure
- Important response fields
- Project/task/sprint values returned
- Relationship between API response and UI

## Observed request inventory

| Workflow step | HTTP method | URL/path | Request headers relevant to authentication | Query/path parameters | Request payload | HTTP status code | Response structure | Important response fields | Project/task/sprint values returned | Relationship between API response and UI |
|---|---|---|---|---|---|---|---|---|---|---|
| Dashboard | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed |
| Projects | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed |
| Sprint Planning | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed |
| Task Management | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed |
| Dashboard Project Performance | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed | Not observed |

## API validation opportunities

### 1. Project listing
Status: Not observed.

Evidence: The Projects page was visible and showed the project card for Refactor_Mobile, but no corresponding API request was captured in the browser Network tab during the observed session.

Validation opportunity: Not observed.

### 2. Project metadata
Status: Not observed.

Evidence: The project card displayed:
- Project name: Refactor_Mobile
- Project key: PC_007
- Project status: Planning
- Owner: Jeyakrishna S

However, no API request for project metadata was directly observed in the browser Network tab.

Validation opportunity: Not observed.

### 3. Sprint summary
Status: Not observed.

Evidence: Sprint Planning displayed:
- Active sprints: 1
- Completed sprints: 0

No sprint summary API request was observed in the browser Network tab.

Validation opportunity: Not observed.

### 4. Task summary
Status: Not observed.

Evidence: Task Management displayed:
- Total tasks: 3
- In Progress: 2
- Completed: 0
- Not Started: 0

No task summary API request was observed in the browser Network tab.

Validation opportunity: Not observed.

### 5. Dashboard metrics
Status: Not observed.

Evidence: The dashboard displayed:
- Active Projects: 1
- Tasks: 3
- Total Sprints: 1
- Total Releases: 0
- Project Performance row for Refactor_Mobile: Tasks=3, Completion=0%, Issues=2

No dashboard metrics API request was observed in the browser Network tab.

Validation opportunity: Not observed.

## UI vs API consistency validation

This section is limited to values that were directly observed in the UI; no API response was available to compare against them.

| Value to validate | UI observed | API observed | Result |
|---|---|---|---|
| Project name | Refactor_Mobile | Not observed | UI confirmed; API not observed |
| Project key | PC_007 | Not observed | UI confirmed; API not observed |
| Project status | Planning | Not observed | UI confirmed; API not observed |
| Active sprints | 1 | Not observed | UI confirmed; API not observed |
| Completed sprints | 0 | Not observed | UI confirmed; API not observed |
| Total tasks | 3 | Not observed | UI confirmed; API not observed |
| In Progress | 2 | Not observed | UI confirmed; API not observed |
| Completed | 0 | Not observed | UI confirmed; API not observed |
| Dashboard completion | 0% | Not observed | UI confirmed; API not observed |
| Dashboard issues | 2 | Not observed | UI confirmed; API not observed |

## Important notes
- No authenticated API calls were observed during the verified workflow in the live browser session.
- This means the data visible in the UI cannot be mapped to a real observed endpoint without inventing a contract.
- The app should therefore be treated as having no observable API evidence for the tested workflow at the moment of discovery.
- No requests that would confirm authentication headers, query parameters, request payloads, status codes, or response schemas were visible in this session.
- No destructive, high-volume, or non-essential API requests were executed.

## Final investigation result
During the final browser-only verification, the application still did not expose any directly observable API request for the validated workflow. The browser showed rendered page content and route navigation, but no actual fetch/XHR/WebSocket/document API call for the project/sprint/task/dashboard data was available to inspect.

A console-level network error was observed in the browser: "Failed to load resource: the server responded with a status of 401 (Unauthorized)". However, the failed resource URL was not exposed in the browser output, so it cannot be documented as a valid endpoint or request contract without guessing.

API endpoints were not observable from the authorized browser session.

## Conclusion
The app's verified workflow was observed in the browser UI, but the actual underlying API traffic for the same workflow was not observable in the browser Network tab during this session. For this reason, all API-related details for the workflow are documented as "Not observed" and no endpoint names or response contracts are claimed.
