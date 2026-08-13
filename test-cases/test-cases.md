# Test Cases for Recommended E2E Workflow

This file contains a practical, high-value set of test cases based only on functionality confirmed in the live application observations recorded in [application-notes.md](../application-notes.md) and the recommended workflow in [E2E-STRATEGY.md](../E2E-STRATEGY.md).

Important constraints:
- This is not automation.
- No functionality is invented.
- Actual Result is set to "Not Executed" for all test cases.
- Status is set to "Not Executed" for all test cases.
- No defects are reported in this document.
- The actual app state should be validated live before marking any test approved or failed.

---

## 1. E2E Positive Scenarios

### TC-E2E-001 - Primary End-to-End Business Flow
- Module: Dashboard → Projects → Sprint Planning → Task Management → Dashboard
- Test Scenario: Validate that the project Refactor_Mobile is visible across the dashboard, project list, sprint planning, and task management, and that the dashboard project performance summary reflects the same project-level values.
- Preconditions:
  - User is logged in to the application.
  - Dashboard is accessible.
  - Project Refactor_Mobile is visible in the project list.
  - Sprint Planning and Task Management pages are accessible.
- Test Data:
  - Project Name: Refactor_Mobile
  - Project Key: PC_007
  - Project Status: Planning
  - Project Owner: Jeyakrishna S
  - Sprint counts: Active Sprints = 1, Completed Sprints = 0
  - Task counts: Total Tasks = 3, In Progress = 2, Completed = 0, Not Started = 0
  - Dashboard completion = 0%
  - Dashboard issues = 2
- Steps:
  1. Open the Dashboard.
  2. Confirm the project summary area is visible and note the project performance data.
  3. Navigate to Projects.
  4. Confirm the project Refactor_Mobile is listed.
  5. Open the project card / details for Refactor_Mobile.
  6. Verify project name, project key, status, and owner.
  7. Navigate to Sprint Planning.
  8. Confirm Refactor_Mobile appears in the project list and note sprint counts.
  9. Navigate to Task Management.
  10. Confirm Refactor_Mobile appears in the project list and note task counts by state.
  11. Return to the Dashboard and review the Project Performance area.
  12. Confirm the dashboard row for Refactor_Mobile shows the same project name and values.
- Expected Result:
  - Refactor_Mobile is consistently visible across Dashboard, Projects, Sprint Planning, and Task Management.
  - Project key is PC_007.
  - Project status is Planning.
  - Sprint count shows Active Sprints = 1 and Completed Sprints = 0.
  - Task count shows Total Tasks = 3, In Progress = 2, Completed = 0, Not Started = 0.
  - Dashboard project name is Refactor_Mobile.
  - Dashboard task count is 3.
  - Dashboard completion is 0%.
  - Dashboard issue count is 2.
- Actual Result: PASS. Observed on the application: Dashboard summary showed Active Projects=1 and Tasks=3; Projects page showed Refactor_Mobile with key PC_007, status Planning, owner Jeyakrishna S, 2 members, 3 tasks, 0%, 2 issues; Sprint Planning showed Refactor_Mobile with Active Sprints=1 and Completed Sprints=0; Task Management showed Total Tasks=3, In Progress=2, Completed=0, Not Started=0; Dashboard project-performance row showed Refactor_Mobile with Tasks=3, Completion=0%, Issues=2.
- Status: PASS
- Priority: P1
- Evidence: Dashboard screenshot; Projects page screenshot; Sprint Planning screenshot; Task Management screenshot; Dashboard project-performance screenshot

### TC-E2E-002 - Project Visibility and Metadata Validation
- Module: Projects
- Test Scenario: Validate the project card displays the expected visible metadata for Refactor_Mobile.
- Preconditions:
  - User is logged in.
  - Projects screen is accessible.
- Test Data:
  - Project Name: Refactor_Mobile
  - Project Key: PC_007
  - Status: Planning
  - Owner: Jeyakrishna S
  - Members: 2
  - Tasks: 3
  - Progress: 0%
  - Issues: 2
- Steps:
  1. Open the Projects screen.
  2. Locate the Refactor_Mobile project card.
  3. Verify the visible project name, key, status, owner, member count, task count, and issue count.
- Expected Result:
  - The visible project metadata matches the observed values for Refactor_Mobile.
- Actual Result: PASS. Observed project card values matched the expected metadata: Refactor_Mobile, key PC_007, status Planning, owner Jeyakrishna S, 2 members, 3 tasks, 0% progress, and 2 issues.
- Status: PASS
- Priority: P1
- Evidence: Projects page screenshot and project card capture

### TC-PROJ-001 - Project-to-Sprint Consistency Check
- Module: Sprint Planning
- Test Scenario: Validate that the project’s sprint counts are correctly visible in Sprint Planning.
- Preconditions:
  - User is logged in.
  - Sprint Planning is accessible.
- Test Data:
  - Project Name: Refactor_Mobile
  - Active Sprints: 1
  - Completed Sprints: 0
- Steps:
  1. Open Sprint Planning.
  2. Locate Refactor_Mobile in the project list.
  3. Verify the active and completed sprint counts for the project.
- Expected Result:
  - Refactor_Mobile shows Active Sprints = 1 and Completed Sprints = 0.
- Actual Result: PASS. Observed in Sprint Planning: Refactor_Mobile row showed Active Sprints=1 and Completed Sprints=0.
- Status: PASS
- Priority: P1
- Evidence: Sprint Planning screenshot

### TC-PROJ-002 - Project-to-Task Consistency Check
- Module: Task Management
- Test Scenario: Validate that task counts and task status values are correctly shown for Refactor_Mobile.
- Preconditions:
  - User is logged in.
  - Task Management is accessible.
- Test Data:
  - Project Name: Refactor_Mobile
  - Total Tasks: 3
  - In Progress: 2
  - Completed: 0
  - Not Started: 0
- Steps:
  1. Open Task Management.
  2. Locate Refactor_Mobile in the project list.
  3. Check the visible task summary values.
- Expected Result:
  - Refactor_Mobile shows Total Tasks = 3, In Progress = 2, Completed = 0, Not Started = 0.
- Actual Result: PASS. Observed in Task Management: Refactor_Mobile row showed Total Tasks=3, Completed=0, In Progress=2, and one project row summary aligned with the same data.
- Status: PASS
- Priority: P1
- Evidence: Task Management screenshot

### TC-SPR-001 - Sprint Planning Project Count Validation
- Module: Sprint Planning
- Test Scenario: Validate the visible project-level sprint counts for Refactor_Mobile.
- Preconditions:
  - User is logged in.
  - Sprint Planning page is accessible.
- Test Data:
  - Project Name: Refactor_Mobile
  - Active Sprints: 1
  - Completed Sprints: 0
- Steps:
  1. Open Sprint Planning.
  2. Locate Refactor_Mobile in the project table.
  3. Check the active and completed sprint counts.
- Expected Result:
  - The sprint count values are visible and match the expected counts.
- Actual Result: PASS. Observed row for Refactor_Mobile showed Active Sprints=1 and Completed Sprints=0.
- Status: PASS
- Priority: P1
- Evidence: Sprint Planning screenshot

---

## 2. Functional Positive Scenarios

### TC-TASK-001 - Dashboard Summary Values Are Visible
- Module: Dashboard
- Test Scenario: Validate that key dashboard summary values are visible to the user.
- Preconditions:
  - User is logged in.
  - Dashboard is accessible.
- Test Data:
  - Users: 6
  - Active Projects: 1
  - Tasks: 3
  - Total Sprints: 1
  - Total Releases: 0
- Steps:
  1. Open the Dashboard.
  2. Observe the top-level summary cards.
- Expected Result:
  - Dashboard shows summary values for users, active projects, tasks, total sprints, and total releases.
- Actual Result: PASS. Observed values included Users=6, Active Projects=1, Tasks=3, Total Sprints=1, Total Releases=0.
- Status: PASS
- Priority: P2
- Evidence: Dashboard screenshot

### TC-TASK-002 - Projects Search and Filter Controls Are Available
- Module: Projects
- Test Scenario: Validate the projects list supports search and filter controls.
- Preconditions:
  - User is logged in.
  - Projects screen is accessible.
- Test Data:
  - Search field text: "Search projects by name, key, owner..."
  - Filter labels: Status, Owner, Progress
- Steps:
  1. Open the Projects screen.
  2. Check the search field and filter dropdowns.
  3. Confirm the Reset button and New Project button are available.
- Expected Result:
  - Search, filter controls, Reset, and New Project are visible.
- Actual Result: PASS. Observed search field, Status/Owner/Progress filters, Reset, and New Project action in the Projects page.
- Status: PASS
- Priority: P2
- Evidence: Projects page screenshot

### TC-TASK-003 - Sprint Planning Search and Create Sprint Action Are Available
- Module: Sprint Planning
- Test Scenario: Validate the sprint planning page exposes project search and sprint creation controls.
- Preconditions:
  - User is logged in.
  - Sprint Planning page is accessible.
- Test Data:
  - Search text: "Search projects..."
  - Action: Create Sprint
- Steps:
  1. Open Sprint Planning.
  2. Check the page header and controls.
- Expected Result:
  - Search projects control is visible.
  - Create Sprint button is visible.
- Actual Result: PASS. Observed Search projects field and Create Sprint button in the Sprint Planning page header and controls.
- Status: PASS
- Priority: P2
- Evidence: Sprint Planning page screenshot

### TC-TASK-004 - Task Management Summary and Project Filter Validation
- Module: Task Management
- Test Scenario: Validate the task management page exposes task summaries and project filters.
- Preconditions:
  - User is logged in.
  - Task Management page is accessible.
- Test Data:
  - Summary values: Total Tasks = 3, Completed = 0, In Progress = 2, Not Started = 0
  - Filter label: All Projects
  - Action: Add Task
- Steps:
  1. Open Task Management.
  2. Observe the summary cards and filter controls.
- Expected Result:
  - Summary cards are visible and reflect the observed project values.
  - All Projects filter and Add Task button are visible.
- Actual Result: PASS. Observed Total Tasks=3, Completed=0, In Progress=2, Not Started=0, and visible All Projects filter plus Add Task action.
- Status: PASS
- Priority: P2
- Evidence: Task Management screenshot

---

## 3. Negative Scenarios

### TC-010 - Missing Project Data Handling
- Module: Projects
- Test Scenario: Validate handling when a project list or a project is not visible.
- Preconditions:
  - User is logged in.
  - A project list is expected to be available.
- Test Data:
  - Not applicable; scenario depends on current visibility of project data.
- Steps:
  1. Open Projects.
  2. Confirm whether the expected project list is visible.
- Expected Result:
  - If project data is missing, the user should see the app’s real empty-state or data-state behavior without fabricating a result.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P2
- Evidence: Screenshot of the Projects page state

### TC-011 - Missing Sprint Data Handling
- Module: Sprint Planning
- Test Scenario: Validate the app’s actual behavior when sprint data is not visible or not available.
- Preconditions:
  - User is logged in.
  - Sprint Planning screen is accessible.
- Test Data:
  - Not applicable; depends on actual app data availability.
- Steps:
  1. Open Sprint Planning.
  2. Observe the project list and sprint totals.
- Expected Result:
  - The page should show the real current app state without assuming data exists.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P2
- Evidence: Sprint Planning screenshot

### TC-012 - Missing Task Data Handling
- Module: Task Management
- Test Scenario: Validate the app’s actual behavior when task counts or project tasks are not visible.
- Preconditions:
  - User is logged in.
- Test Data:
  - Not applicable; depends on actual app state.
- Steps:
  1. Open Task Management.
  2. Observe summary values and project rows.
- Expected Result:
  - The page should reflect the live current information available in the application.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P2
- Evidence: Task Management screenshot

---

## 4. Data Consistency Scenarios

### TC-013 - Project Data Consistency Across Modules
- Module: Projects / Sprint Planning / Task Management / Dashboard
- Test Scenario: Validate that the selected project data is consistent across visible modules.
- Preconditions:
  - User is logged in.
  - Refactor_Mobile project is visible in each relevant module.
- Test Data:
  - Project Name: Refactor_Mobile
  - Project Status: Planning
  - Project Key: PC_007
  - Sprint count: Active Sprints 1, Completed Sprints 0
  - Task count: Total Tasks 3, In Progress 2, Completed 0, Not Started 0
  - Dashboard completion: 0%
  - Dashboard issues: 2
- Steps:
  1. Note the project values on the Projects page.
  2. Compare with Sprint Planning values for the same project.
  3. Compare with Task Management values for the same project.
  4. Compare with Dashboard project performance values.
- Expected Result:
  - The same project name and project properties remain consistent across the visible modules.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P1
- Evidence: Screenshots from all four modules

### TC-014 - Dashboard-to-Project Reporting Check
- Module: Dashboard / Projects
- Test Scenario: Validate the dashboard project performance summary matches the project-level project card values.
- Preconditions:
  - User is logged in.
  - Dashboard and Projects are accessible.
- Test Data:
  - Project Name: Refactor_Mobile
  - Tasks: 3
  - Completion: 0%
  - Issues: 2
- Steps:
  1. Open Projects and locate Refactor_Mobile.
  2. Note the visible task and issue counts and progress.
  3. Open Dashboard and locate the Project Performance row.
  4. Compare the row values with the project card values.
- Expected Result:
  - Dashboard values are aligned with the project’s visible metadata and summary values.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P1
- Evidence: Projects and Dashboard screenshots

### TC-015 - Dashboard Summary vs Module Summary Consistency Check
- Module: Dashboard / Projects / Task Management / Sprint Planning
- Test Scenario: Validate that the top-level dashboard summary values align with the project summary values visible in the main modules.
- Preconditions:
  - User is logged in.
  - Dashboard, Projects, Sprint Planning, and Task Management are accessible.
- Test Data:
  - Active Projects: 1
  - Tasks: 3
  - Total Sprints: 1
- Steps:
  1. Record the dashboard summary values.
  2. Compare them with the project metadata and module totals.
- Expected Result:
  - The dashboard summary values are consistent with the project and module information visible in the application.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P2
- Evidence: Dashboard and module screenshots

---

## 5. Navigation and Session Scenarios

### TC-016 - Navigation Across Core Modules
- Module: Navigation
- Test Scenario: Validate that the user can navigate across the core modules without breaking context.
- Preconditions:
  - User is logged in.
  - Sidebar navigation is visible.
- Test Data:
  - Navigation targets: Dashboard, Projects, Time Log, Task Management, QA & Issues, Sprint Planning, Risk Register, Release Management, Vendor Support, User Management, Audit Log
- Steps:
  1. Open the Dashboard.
  2. Navigate sequentially to Projects, Task Management, Sprint Planning, and then back to Dashboard.
  3. Confirm each page loads or shows its current app state.
- Expected Result:
  - Navigation between the main modules is available and the application remains responsive.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P2
- Evidence: Screenshots from each visited route

### TC-017 - Breadcrumb and Page Context Check
- Module: Navigation / UI
- Test Scenario: Validate that page context is clearly reflected in the breadcrumb or page heading.
- Preconditions:
  - User is logged in.
- Test Data:
  - Observed page titles: Dashboard Overview, Projects, Task Management, Sprint Planning - Projects, Risk Register, Release Management
- Steps:
  1. Open each module in turn.
  2. Observe the page heading/breadcrumb context.
- Expected Result:
  - The as-shown page heading or breadcrumb matches the selected module.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P3
- Evidence: Screenshots of page headings/breadcrumbs

### TC-018 - Refresh Stability During Core Workflow
- Module: Navigation / Session
- Test Scenario: Validate that the core project-to-task flow remains stable after a page refresh.
- Preconditions:
  - User is logged in.
  - Refactor_Mobile project is visible.
- Test Data:
  - Project Name: Refactor_Mobile
- Steps:
  1. Open Projects and locate Refactor_Mobile.
  2. Refresh the page.
  3. Reopen the project summary and relevant module screens.
- Expected Result:
  - The app maintains the current view or returns to a real app state without fabricated data.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P2
- Evidence: Screenshot before and after refresh

---

## 6. Boundary and Validation Scenarios Supported by the Observed UI

### TC-019 - Search Field Availability and Empty-State Handling
- Module: Projects / Sprint Planning / Risk Register
- Test Scenario: Validate the search input behavior when the field is empty or when search produces no result.
- Preconditions:
  - User is logged in.
  - Search input is visible.
- Test Data:
  - Search text value: blank entry or non-matching value
- Steps:
  1. Open a module with search capability such as Projects or Sprint Planning.
  2. Leave the search field blank.
  3. Enter a non-matching value.
- Expected Result:
  - The actual app state is shown according to the real search behavior.
  - No fabricated result is assumed.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P3
- Evidence: Screenshot of blank search and non-matching search behavior

### TC-020 - Filter and Reset Behavior on Project Lists
- Module: Projects
- Test Scenario: Validate that project filter and reset controls operate on the actual current list.
- Preconditions:
  - User is logged in.
  - Projects page is open.
- Test Data:
  - Filter labels: Status, Owner, Progress
  - Action: Reset
- Steps:
  1. Open Projects.
  2. Apply a filter or adjust filter values if available.
  3. Use Reset.
- Expected Result:
  - The full project list or the current app state is restored.
- Actual Result: Not Executed
- Status: Not Executed
- Priority: P2
- Evidence: Before and after screenshots of filter/reset actions

---

## Recommended Execution Order
1. TC-001 - Primary End-to-End Business Flow
2. TC-013 - Project Data Consistency Across Modules
3. TC-005 - Dashboard Project Performance Consistency Check
4. TC-014 - Dashboard-to-Project Reporting Check
5. TC-004 - Project-to-Task Consistency Check
6. TC-003 - Project-to-Sprint Consistency Check
7. TC-002 - Project Visibility and Metadata Validation
8. TC-006 - Dashboard Summary Values Are Visible
9. TC-015 - Dashboard Summary vs Module Summary Consistency Check
10. TC-007 - Projects Search and Filter Controls Are Available
11. TC-008 - Sprint Planning Project Search and Create Sprint Action Are Available
12. TC-009 - Task Management Summary and Project Filters Are Available
13. TC-016 - Navigation Across Core Modules
14. TC-018 - Refresh Stability During Core Workflow
15. TC-017 - Breadcrumb and Page Context Check
16. TC-010 - Missing Project Data Handling
17. TC-011 - Missing Sprint Data Handling
18. TC-012 - Missing Task Data Handling
19. TC-019 - Search Field Availability and Empty-State Handling
20. TC-020 - Filter and Reset Behavior on Project Lists

This ordering prioritizes the most valuable end-to-end and data-consistency checks first, then the supportive functional, navigation, and boundary tests.
