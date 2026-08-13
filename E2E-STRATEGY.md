# Recommended Mandatory E2E Workflow Strategy

## 1. Scope and assessment basis
This recommendation is based only on the observed application behavior recorded in [application-notes.md](application-notes.md), the assessment requirements in [TealVue_QA_Assessment.pdf](TealVue_QA_Assessment.pdf), and the execution plan in [ASSESSMENT_PLAN.md](ASSESSMENT_PLAN.md).

Important constraints:
- The recommendation must be feasible within the assessment time.
- It must be supported by functionality that was actually observed in the app.
- It must not rely on unconfirmed module behavior.
- Time Log, QA & Issues, and Audit Log were observed in a loading state and therefore remain unconfirmed for workflow execution.
- No automation or test-case creation is included in this strategy document.

---

## 2. Possible cross-module workflows observed in the application
The following cross-module workflow candidates are supported by actual UI observations only:

1. Project -> Sprint Planning -> Dashboard
   - Observed project list and sprint counts exist.
   - Dashboard aggregates project and sprint metrics.
   - This is a valid candidate, but it is more limited than the task-based workflow because the exact sprint detail process was not fully observed.

2. Project -> Task Management -> Dashboard
   - Project list and task totals/statuses are directly visible.
   - Dashboard includes project performance and task overview data.
   - This is a strong candidate because task status and task counts were observed.

3. Project -> Risk Register -> Dashboard
   - Risk register exists and is grouped by project.
   - Dashboard includes a risk overview.
   - This is useful for risk reporting checks but less compelling as the primary E2E workflow because the risk records themselves were zero in the observed data.

4. Project -> Release Management -> Dashboard
   - Release management lists project release totals.
   - Dashboard shows total releases.
   - This is possible as a cross-module check, but the release lifecycle and detail flow were not fully observed.

5. Project -> Members / Admin -> Dashboard
   - Project cards show owners, team members, and project metadata.
   - Admin user management exists, but the user list was empty and role details were not visible.
   - This is not a strong or complete end-to-end workflow to rely on for the mandatory E2E requirement.

6. Project -> Task Management -> Project Performance dashboard
   - This is a narrower form of the task-based workflow and is the most realistic option because it combines project context with task status and dashboard reporting in a single journey.

---

## 3. Recommended primary E2E workflow
### Workflow name
Project-to-Task-and-Dashboard Business Flow

### Business objective
Verify that a project can be located in the portfolio, that its task and sprint context is visible in the relevant modules, and that the dashboard reflects the same project-level status information in a consistent way.

This is the strongest realistic E2E candidate because it is directly supported by the observed UI data for:
- Projects
- Sprint Planning
- Task Management
- Dashboard / Project Performance

### Preconditions
- User is logged in to the application with an authenticated session.
- The application is accessible at https://manage.tealvue.in.
- At least one project is present in the system and visible in the project list.
- The observed project currently available in the app is Refactor_Mobile.
- The dashboard is available and shows summary data.

### Modules involved
- Projects
- Sprint Planning
- Task Management
- Dashboard
- Optional cross-check: Risk Register and Release Management for supporting consistency checks

---

## 4. Confirmed workflow steps
The following steps are supported by the actual observed application state in [application-notes.md](application-notes.md):

1. Log in to the application and reach the dashboard.
2. Open the Projects module.
3. Confirm that a project exists in the project list with visible metadata.
4. Observe the project entry for Refactor_Mobile with the following visible details:
   - Name: Refactor_Mobile
   - Key: PC_007
   - Status: Planning
   - Owner: Jeyakrishna S
   - Members: 2
   - Tasks: 3
   - Progress: 0%
   - Issues: 2
5. Navigate to Sprint Planning.
6. Confirm the same project appears in the sprint-planning list and shows sprint counts.
7. Observe the following sprint data for the project:
   - Active Sprints: 1
   - Completed Sprints: 0
8. Navigate to Task Management.
9. Confirm the same project appears in the task-management list.
10. Observe the project task summary:
   - Total Tasks: 3
   - In Progress: 2
   - Completed: 0
   - Not Started: 0
11. Return to the dashboard.
12. Confirm the dashboard contains project summary information and a project performance section that includes Refactor_Mobile.
13. Validate that the dashboard project-performance row shows:
   - Project Name: Refactor_Mobile
   - Tasks: 3
   - Completion: 0%
   - Issues: 2
14. Compare the project-level data points across the modules to check if they are internally consistent within the same session.

These are the strongest confirmed steps because each item was directly observed in the app UI.

---

## 5. Unconfirmed steps requiring validation
The following steps are not reliably confirmed and must be validated before they are treated as part of the formal E2E flow:

- Creating a new project
- Editing a project
- Deleting a project
- Creating a new sprint
- Completing or closing a sprint
- Creating a new task
- Updating task status from one state to another
- Creating a time log entry
- Creating or resolving a QA issue
- Creating or mitigating a risk
- Creating or publishing a release
- Viewing detailed audit logs
- Verifying role-based access and permissions in detail

Reason for exclusion:
- Time Log, QA & Issues, and Audit Log were observed in a loading state, and their detailed workflow behavior is not confirmed.
- The module existence in navigation does not prove the business flow is functional.
- The application-notes file explicitly marks these items as "Not observed" or loading-state only unless directly verified.

---

## 6. Test data needed
This workflow requires only data already visible in the current application state and should not assume new records are created during discovery.

Required existing data:
- Project name: Refactor_Mobile
- Project key: PC_007
- Project status: Planning
- Owner: Jeyakrishna S
- Task count: 3
- Task status values: In Progress, Completed, Not Started
- Sprint counts: Active Sprints 1, Completed Sprints 0
- Issues count: 2
- Completion metric: 0%

Because this is a discovery-focused E2E strategy, the recommended data set is the currently existing project data already visible in the app.

---

## 7. Expected business outcomes
The realistic expected outcomes for this workflow are limited to what can be validated from observed data:
- The project is visible in the Projects screen.
- The same project is visible in Sprint Planning and Task Management.
- The task and sprint summary values appear for the same project.
- The dashboard reflects a project summary that is consistent with the selected project data.
- The selected project is a valid business object that connects across at least the project, sprint, task, and dashboard layers.

These are business outcomes already indicated by the observed UI, without assuming deeper functionality that was not verified.

---

## 8. Important assertions
The primary E2E workflow should focus on assertions that can be validated from the application state observed in the live UI:

- The project Refactor_Mobile exists and is visible in Projects.
- The project key and status are visible on the project card.
- The same project appears in Sprint Planning with sprint totals.
- The same project appears in Task Management with task counts by state.
- The dashboard project-performance row contains the same project name.
- The task total in the dashboard/project performance matches the task total visible in Task Management.
- The issue total in the project summary matches the issue count visible in the project card or dashboard.
- The project completion value in dashboard is 0% and is consistent with the displayed project progress.

Important note:
- These assertions are about live, observed UI consistency.
- They are not assumptions about missing functionality or hidden data.

---

## 9. Negative scenarios to consider later
These negative scenarios are valid for later formal testing, but they should only be executed after confirming the module behavior and without inventing unsupported outcomes.

- Project not visible in the list after refresh
- Project visible in one module but missing in another
- Sprint count mismatch between Sprint Planning and dashboard
- Task count mismatch between Task Management and dashboard
- Project progress or issue count mismatch between project view and reporting section
- Missing data when navigating between modules
- Empty-state or loading-state behavior on Time Log, QA & Issues, or Audit Log screens

These are negative scenarios to evaluate, not confirmed defects.

---

## 10. API validation opportunities
The assessment requires API/data validation; this workflow offers realistic areas to inspect once API responses are accessible, without inventing endpoint names or payload details.

Possible API validation targets:
- Project listing and project metadata responses
- Sprint summary responses for a project
- Task summary responses grouped by state
- Dashboard metrics responses for project health and performance
- Response IDs, names, counts, and status values
- Consistency between UI values and API payload values
- Whether repeated requests or retries affect duplicate data or stale values

Validation points for the API layer:
- HTTP status codes
- Response schema and field names
- Data consistency across modules
- Authentication and authorization basic checks for protected endpoints
- Negative requests with invalid IDs or incomplete payloads

---

## 11. Dashboard/report validation opportunities
The dashboard is a natural validation layer for the primary E2E workflow.

Dashboard elements that can be checked:
- Project Health section
- Project Performance table
- Top Active Projects table
- Sprint Progress section
- Risk Register Overview
- QA & Issues Breakdown
- Time Tracking Overview
- Audit Log Summary

The strongest report consistency validation is:
- Confirm that the same project appears in the project list, sprint planning, task management, and dashboard performance sections.
- Confirm that the metric values shown for that project are consistent across views.

This is a meaningful business-level E2E check because the dashboard is explicitly designed as an aggregated reporting layer.

---

## 12. Potential risks
These are risks to consider while planning the actual E2E execution, but not yet confirmed defects:

1. Partial application state
   - Some modules were observed in a loading state and may not be fully ready for workflow completion.

2. Data inconsistency risk
   - Dashboard values may not align with module-specific data if the application is partially loaded or stale.

3. Incomplete workflow coverage
   - This recommendation intentionally avoids unconfirmed modules such as Time Log, QA & Issues, and Audit Log.

4. Role and permission uncertainty
   - Role names and permission boundaries were not fully observed.

5. Reporting mismatch risk
   - The application dashboard aggregates many data sources; a mismatch between displayed numbers may be a genuine risk area, but it is not a defect until verified.

6. Workflow fragility
   - If the selected project data changes during the assessment, the E2E flow may need to be rerun with the current visible project record.

---

## 13. Final recommendation
The most realistic mandatory E2E workflow for this assessment is:

Project-to-Task-and-Dashboard Business Flow

Why this is the best feasible option:
- It is directly supported by observed application data.
- It covers multiple modules that are confirmed to exist and render content.
- It aligns with the assessment’s mandatory E2E requirement for cross-module business flows.
- It avoids relying on unconfirmed modules, loading-state pages, or invented functionality.
- It is practical and automatable later without creating unsupported assumptions.

This workflow offers the best balance between business coverage, evidence quality, and realism within the assessment time limit.
