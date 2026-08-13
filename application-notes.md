# Application Discovery Notes

This document records only information confirmed during the live browser exploration of the TealVue application. Any item not directly observed is marked as "Not observed". No defects, assumptions, or invented functionality are included.

## 1. Application URL
- Observed application URL: https://manage.tealvue.in
- Observed dashboard URL: https://manage.tealvue.in/dashboard

## 2. Login observations
- Logged-in user profile observed: "Second Super Admin"
- Login page observed at: https://manage.tealvue.in/login
- Login success state observed: User is already authenticated and viewing the application dashboard.
- Login method: Not observed
- Login credentials used: Not observed
- Login failure flow: Not observed
- Logout action observed in sidebar: "Logout"
- Session expiry behavior: Not observed

## 3. Dashboard observations
- Dashboard page title observed: "Dashboard Overview"
- Welcome text observed: "Welcome back, Second Super Admin. Operational summary across projects and users."
- Observed summary values:
  - Users: 6
  - Active Projects: 1
  - Tasks: 3
  - Total Sprints: 1
  - Total Releases: 0
- Dashboard sections observed:
  - Users Overview
  - User Status
  - Project Health
  - Sprint Progress
  - Project Performance
  - Risk Register Overview
  - Top Active Projects
  - Time Tracking Overview
  - QA & Issues Breakdown
  - Audit Log Summary
  - Recent Project Activities
- Observed dashboard metrics from QA & Issues Breakdown:
  - Total Bugs: 2
  - High Severity: 1
  - Critical Severity: 0
  - Resolved / Closed: 0
- Observed dashboard metrics from Audit Log Summary:
  - User Logins: 0
  - Configuration Changes: 13
  - Permission Changes: 0
  - Data Changes: 0
- Recent Project Activities observed entries:
  - "VIEW: USERS"
  - system timestamped as 8/12/2026
- Dashboard page refresh or last updated status: "Last updated: Just now"

## 4. Available modules
The following modules were directly observed in the application sidebar:
- Dashboard
- Projects
- Time Log
- Task Management
- QA & Issues
- Sprint Planning
- Risk Register
- Release Management
- Vendor Support
- Administration:
  - User Management
  - Audit Log

Additional module observation:
- The page title for User Management is "Admin & Access Control" and the tabs include "Users" and "Roles & Permissions".

## 5. Navigation structure
- Sidebar navigation observed with links to the modules listed above.
- Breadcrumb navigation observed on pages such as:
  - Home > Dashboard Overview
  - Home > Dashboard
  - Home > Projects
  - Home > Task Management > Projects
  - Home > Sprint Planning - Projects
  - Home > Risk Register
  - Home > Release Management
- Top-level navigation is organized as a left sidebar plus breadcrumb path.
- Search/filter controls observed on list pages for projects, risks, and release/project selection screens.
- Page loading states observed on some routes: "Initializing TealVue" for Time Log, issues, and audit log pages during observation.
- Additional navigation elements observed:
  - Theme toggle
  - Notifications button
  - System Settings button
  - Profile menu for "Second Super Admin"

## 6. Project workflow
- Project screen observed with heading: "Projects"
- Observed project stats:
  - Total Projects: 1
  - Active Projects: 0
  - Completed Projects: 0
  - On Hold Projects: 0
  - Planned Projects: 1
  - Overdue Projects: 0
- Observed project search/filter controls:
  - Search projects by name, key, owner
  - Filters: Status, Owner, Progress
  - Reset button
  - New Project button
  - List view / Card view controls
- Observed project card details for a project named "Refactor_Mobile":
  - Project key: PC_007
  - Status: Planning
  - Description: "No description provided"
  - Owner: Jeyakrishna S
  - Team members visible: 2 members
  - Tasks: 3
  - Progress: 0%
  - Issues: 2
- Project member visibility observed: A project card shows avatars for two members and the owner name.
- Project actions button observed: "Project actions"
- Project-level workflow states observed in visible cards or stats:
  - Planning
  - Active
  - Completed
  - On Hold
  - Planned
  - Overdue
- Project creation flow: Not observed
- Project edit flow: Not observed
- Project deletion flow: Not observed
- Detailed project permissions by role: Not observed

## 7. Sprint workflow
- Sprint planning screen observed with heading: "Sprint Planning - Projects"
- Screen text: "Select a project to view and manage its sprints"
- Observed controls:
  - Search projects
  - Create Sprint button
  - Project rows with active/completed sprint counts
- Observed row values:
  - All Sprints: Active Sprints 1, Completed Sprints 0
  - Refactor_Mobile: Active Sprints 1, Completed Sprints 0
- Sprint status states observed in table labels:
  - Active Sprints
  - Completed Sprints
- Sprint creation workflow: Not observed
- Sprint completion flow: Not observed
- Sprint assignment details: Not observed
- Sprint-related fields beyond counts: Not observed

## 8. Task workflow
- Task Management screen observed with heading: "Task Management"
- Screen text: "Select a project to view its task lists and manage categories."
- Observed summary values:
  - Total Tasks: 3
  - Completed: 0
  - In Progress: 2
  - Not Started: 0
- Observed controls:
  - Search projects
  - Project filter control
  - Add Task button
- Observed project rows:
  - All Tasks: 3 tasks, 0 completed, 2 in progress
  - Refactor_Mobile: 2 total lists, 3 tasks, 0 completed, 2 in progress
- Task workflow states observed:
  - In Progress
  - Completed
  - Not Started
- Task creation flow: Not observed
- Task assignment details: Not observed
- Task update flow: Not observed
- Task deletion flow: Not observed
- Task list/category fields: Not observed
- Task-specific validation details: Not observed

## 9. Time Log workflow
- Time Log module exists in navigation.
- Time Log page observed as loading state: "Initializing TealVue"
- Time Log dashboard summary on main dashboard:
  - Hours Logged This Month: 0 hrs
  - Active Contributors: 6 Members
  - Time Log Status: Active Tracking
  - Period: July 2026
- Time Log entries, creation flow, editing flow, and validation details: Not observed
- Time log association with tasks: Not observed

## 10. QA / Issue workflow
- QA & Issues module exists in navigation.
- Direct issue page load state observed: "Initializing TealVue"
- Dashboard QA & Issues Breakdown observed:
  - Total Bugs: 2
  - High Severity: 1
  - Critical Severity: 0
  - Resolved / Closed: 0
- Vendor Support page observed with heading: "Vendor / API Issues"
- Vendor issue screen summary:
  - Total Issues: 1
  - Blocked: 0
  - In Progress: 0
  - Escalated: 0
  - Resolved / Closed: 0
- Observed vendor issue row:
  - ID: VND-1
  - Category / Type: Data Feed / Performance
  - Issue Description: Testing
  - Priority: P2
  - Status: Email Sent
  - Raised to Vendor: Yes
  - Our Action: testing
- QA / issue creation workflow: Not observed
- Issue linkage to tasks/sprints: Not observed
- Issue status workflow beyond the vendor issue labels: Not observed
- Detailed QA issue fields: Not observed

## 11. Risk workflow
- Risk Register page observed with heading: "Risk Register"
- Screen text: "Log and track project risks across all platforms"
- Observed controls:
  - Search risks
  - Filter by status and project
  - Refresh risks table
  - Export PDF
  - Log New Risk
- Observed risk summary values:
  - Total Risks: 00
  - Critical: 00
  - Open: 00
  - Mitigated: 00
- Observed table groups:
  - All Risks
  - Closed / Mitigated Risks
  - Refactor_Mobile
- Observed row values for all groups: 0
- Risk creation workflow: Not observed
- Risk mitigation actions: Not observed
- Risk status values beyond totals and group labels: Not observed
- Risk-related fields: Not observed

## 12. Release workflow
- Release Management page observed with heading: "Release Management"
- Screen text: "Manage and track releases across all projects"
- Observed controls:
  - Search projects
  - New Release button
- Observed table columns:
  - PROJECT NAME
  - TOTAL RELEASES
  - RELEASED
- Observed project row values:
  - Refactor_Mobile: Total Releases 1, Released 0
- Release publication flow: Not observed
- Release status values beyond Released count: Not observed
- Release-related fields: Not observed
- Linkage to sprint/task data: Not observed

## 13. Dashboard / Reporting observations
- Dashboard contains reporting cards and summary panels including:
  - Project Performance table
  - Risk Register Overview
  - Time Tracking Overview
  - QA & Issues Breakdown
  - Audit Log Summary
- Observed Project Performance table row:
  - Project: Refactor_Mobile
  - Tasks: 3
  - Completion: 0%
  - Issues: 2
- Observed Top Active Projects table row:
  - Project Name: Refactor_Mobile
  - Owner: Jeyakrishna S
  - Tasks: 3
  - Progress: 0%
- Observed reporting capabilities visible as UI elements:
  - Search field
  - Filter controls
  - Table/list views
  - Export PDFs in risk register
- Export/report generation beyond risk register: Not observed
- Detailed report content or drill-down behavior: Not observed

## 14. Activity / Audit observations
- Audit Log module exists in navigation.
- Audit Log page route is available but was not fully observable during this session; route appears to load as "Initializing TealVue".
- Dashboard Audit Log Summary observed values:
  - User Logins: 0
  - Configuration Changes: 13
  - Permission Changes: 0
  - Data Changes: 0
- Recent Project Activities section observed entries with activity text "VIEW: USERS" and timestamp 8/12/2026.
- Activity log detail view: Not observed
- Audit event types beyond the summary counts: Not observed
- Filter/search capability in audit log: Not observed

## 15. User roles and permissions that I actually observed
- Logged-in profile observed: "Second Super Admin"
- Administration module observed: User Management and Audit Log.
- Admin screen title: "Admin & Access Control"
- User Management screen visible tabs:
  - Users
  - Roles & Permissions
- Search field in user management: "Search by name, email or role..."
- Visible user table state observed: "No users found" when the data table is empty.
- Total Users count in admin screen: 0
- Defined roles count in admin screen: 0
- Active accounts count in admin screen: 0
- Specific role names beyond the logged-in profile label: Not observed
- Exact permission matrix: Not observed
- Cross-user access behavior: Not observed
- Role-based restrictions in UI: Not observed

## 16. Important fields and validations observed
The following fields/labels were directly observed in the application UI:
- Project fields observed:
  - Project name
  - Project key
  - Description
  - Status
  - Owner
  - Members
  - Tasks
  - Issues
  - Progress
- Risk fields observed in risk register UI:
  - Search risks
  - Status filter
  - Project filter
  - Project Name
  - Total Risks
  - In Progress
  - Closed / Mitigated
- Release fields observed:
  - Project Name
  - Total Releases
  - Released
- Vendor issue fields observed:
  - ID
  - Category / Type
  - Issue Description
  - Priority
  - Status
  - Raised to Vendor
  - Our Action
- User management fields observed:
  - User
  - ROLE
  - Status
  - LAST LOGIN
- Validation messages or required-field errors: Not observed
- Numeric constraints: Not observed
- Date constraints: Not observed
- Max-length validation: Not observed
- Email/format validation rules: Not observed
- Duplicate detection behavior: Not observed

## 17. Possible cross-module relationships
The following relationships are directly supported by observed UI data:
- Project to sprint relationship: Sprint planning screen shows a project list and sprint counts per project.
- Project to task relationship: Task Management page lists projects and shows task totals for each project.
- Project to issue relationship: Dashboard project performance card and project card show issues count per project.
- Project to risk relationship: Risk Register groups risks by project and shows project rows.
- Project to release relationship: Release Management lists projects and their release totals.
- Project to user/member relationship: Project card shows members and owner.
- Dashboard to multiple modules: Dashboard aggregates values from users, tasks, sprints, releases, risks, issues, and activity data.
- Activity/audit relationship: Dashboard Audit Log Summary and Recent Project Activities appear to summarize historical or administrative actions.
- Time tracking relationship: Dashboard Time Tracking Overview is connected to a time-log module but no time log entries were visible.

## 18. Potential high-risk areas
These are discovery observations that may merit deeper investigation later, but are not reported as defects at this stage:
- The dashboard shows 6 users, while the admin user management screen currently shows 0 users in the visible table and 0 active accounts.
- The dashboard project health card shows project issues count 2, while the Risk Register summary shows 0 risks.
- The dashboard indicates 2 total bugs, but the direct QA & Issues page was not observable during this discovery phase and the underlying issue list could not be confirmed.
- Some routes (Time Log, QA & Issues, Audit Log) were observed as "Initializing TealVue" during inspection, which may indicate loading or data availability issues that need validation later.
- Release Management shows 1 total release for Refactor_Mobile, while the dashboard says Total Releases = 0; this may indicate a reporting or synchronization inconsistency, but it was not confirmed as a defect during discovery.

## 19. Unclear behavior / requirement questions
- The Time Log page did not render observable content during this session; it showed only the loading state.
- The QA & Issues page did not render observable content during this session; it showed only the loading state.
- The Audit Log page did not render observable content during this session; it showed only the loading state.
- It is unclear whether the admin user list is empty because there are no users, because the screen is filtered, or because the data is not loading.
- It is unclear whether the risk and issue counts are intentionally different or represent stale/partial data, because the dashboard and module screens do not fully align during observation.
- The exact role definitions and permission model were not visible in the available UI during this discovery phase.

## 20. Summary of captured discovery
- Confirmed application URL: https://manage.tealvue.in
- Confirmed logged-in user profile: Second Super Admin
- Confirmed modules observed in navigation: Dashboard, Projects, Time Log, Task Management, QA & Issues, Sprint Planning, Risk Register, Release Management, Vendor Support, User Management, Audit Log
- Confirmed project data observed: Refactor_Mobile project with 2 members, 3 tasks, 0% progress, 2 issues, status Planning
- Confirmed task workflow states observed: In Progress, Completed, Not Started
- Confirmed sprint workflow counts observed: active and completed sprint totals
- Confirmed risk workflow and release workflow screens observed with filters and table data
- Confirmed some pages are not fully observable during this session and remain marked as Not observed
- No defects reported during this discovery phase
- No automation created during this discovery phase
