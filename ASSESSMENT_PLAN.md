# TealVue QA Assessment Execution Plan

## 1. Purpose and Ground Rules

This plan is based strictly on the TealVue QA assessment document and does not invent application behavior, defects, endpoints, test results, or evidence.

Critical rules from the assessment:
- Log in using the credentials provided by email.
- Independently explore the application before formal testing.
- Apply risk-based testing and prioritize business-critical flows.
- Test positive and negative scenarios.
- Provide reproducible evidence for all confirmed defects.
- Document assumptions where requirements are unclear.
- Do not manufacture defects to inflate counts.
- Classify unclear behavior as a requirement question unless there is sufficient evidence.
- Use only the provided environment and credentials.
- Do not corrupt, delete, or damage shared test data.
- No destructive testing, brute force, or denial-of-service testing.
- No unauthorized high-volume load testing.
- Evidence quality matters more than test-case count.
- AI usage is permitted, but all AI output must be validated against the real application and included in the final submission.

Important: Any behavior that must be validated or discovered must be confirmed against the live application rather than assumed from the document.

---

## 2. Mandatory Requirements Summary

The assessment requires evaluation across the following dimensions:

1. E2E testing across cross-module business workflows (mandatory)
2. Functional and exploratory testing
3. API and data validation
4. Automation with an E2E workflow and a mandatory extended run of more than 30 minutes
5. Security and authorization testing
6. Performance and reliability strategy and controlled execution only
7. UI / usability / compatibility testing
8. Defect reporting with evidence for every confirmed defect
9. Final report with required sections and recommendation
10. Submission package in the required folder/file structure
11. Strict compliance with restrictions and rules
12. AI usage documentation and verification

---

## 3. Required Testing Scope

### 3.1 End-to-End Testing (mandatory)
The assessment explicitly requires at least one complete cross-module business workflow to be documented and tested.

Modules to verify as part of end-to-end business flows:
- Project
- Project Members / Permissions
- Sprint
- Tasks
- Time Log
- QA / Issues
- Risk Register
- Release Management
- Dashboard / Reporting
- Activity / Audit

Required cross-module checks:
- Data consistency across modules
- Task visibility in dashboards, reports, and audit trails
- Lifecycle transitions such as sprint completion, task status changes, and release publishing
- Failure and recovery behavior during a workflow
- Cross-module inconsistencies where data does not match between modules

Discovery requirement:
- The exact application behavior and workflow steps must be discovered from the live application.

### 3.2 Functional and Exploratory Testing
Required focus areas:
- Positive and negative flows
- Boundary values
- Input validation
- State transitions
- Error handling
- Session and navigation behaviors
- Empty states and recovery

Exploratory charter requirement:
- Perform time-boxed exploratory sessions that follow suspicious behavior.
- Document findings that arise during exploration.

### 3.3 API and Data Testing
Required areas:
- HTTP status and schema correctness
- Authentication behavior
- Authorization behavior
- Negative cases
- Duplicate / retry behavior and idempotency risk
- UI-to-API consistency
- Data consistency after deletion or modification

Critical special scenario from the assessment:
- A request times out but the server may already have processed it.
- Investigate whether retrying creates duplicates or inconsistent data.
- Document the associated risk.

### 3.4 Automation
Mandatory automation requirements:
- At least one automated E2E cross-module workflow
- Additional important positive and negative scenarios
- Stable selectors
- Reliable synchronization with async/loading states
- Assertions based on real business outcomes
- Test isolation without state dependency
- Reusable utilities and maintainable architecture
- Failure artifacts such as screenshots, logs, or traces
- README with setup and execution instructions

Mandatory extended run requirement:
- Execute the automation suite continuously for more than 30 minutes.
- Capture start and end timestamps.
- Record total run duration and pass/fail/skip counts.
- Record flaky or intermittent failures.
- Identify root cause of each unique failure.
- Classify each failure as app defect, automation defect, or environment issue.
- Retain screenshots and logs/artifacts.

### 3.5 Security and Authorization
Required checks:
- Invalid credentials and logout behaviors
- Protected pages blocked after session expiry
- Session behavior and expiry handling
- Token not exposed via URL
- Role-based access enforcement
- Horizontal access control checks across users
- Vertical privilege checks for lower-privileged users
- Data exposure review in browser storage, API responses, and URLs

Explicit restriction:
- Do not run brute force, denial-of-service, or destructive security tests.

### 3.6 Performance and Reliability
Required strategy elements:
- Load testing strategy with expected users and RPS
- p50 / p95 / p99 latency definitions
- Error-rate expectations at normal and peak load
- Stress testing to identify breaking point
- Spike testing behavior under sudden traffic increases
- Endurance testing over time for memory leaks and resource exhaustion
- Failure mode analysis for timeout, 4xx/5xx, retry storms, partial failure, and dependency failure

Explicit restriction:
- Do not run high-volume tests against the shared environment without authorization.

### 3.7 UI / Usability / Compatibility
Required areas:
- Layout and visual consistency
- Navigation and keyboard accessibility basics
- Data presentation correctness
- Search, filters, sorting, pagination continuity
- Browser compatibility across Chrome, Firefox, Safari, and Edge
- Responsive layout and mobile usability

---

## 4. Required Defect Reporting Standards

Every confirmed defect must include:
- Defect ID
- Title
- Environment (browser, OS, app version)
- Steps to reproduce
- Test data used
- Expected vs actual result
- Severity and priority
- Frequency (Always / Intermittent / Rarely)
- Evidence (screenshots, API responses, console logs)
- Business impact

Defect classification categories:
- Confirmed Defect
- Potential Issue
- Requirement Question
- Observation / Environment / Automation Issue

Production investigation scenario to investigate:
- Users report task updates sometimes do not persist
- The issue is intermittent and not reproducible in all cases
- Investigate browser/API layer, concurrency, cache/state, and infrastructure layers
- Classify the problem as app defect, automation defect, test-data issue, environment issue, or infrastructure issue
- Escalation triggers include rollback, disabling a feature, escalation, or monitoring

---

## 5. Required Final QA Report Sections

Final report must include all of the following sections:
1. Executive Summary
2. Test Strategy
3. Functional / E2E Results
4. API & Data Results
5. Automation Results
6. Security Results
7. Performance Assessment
8. Defects
9. Risks & Known Gaps
10. AI Usage & Verification
11. Release Recommendation

Release recommendation must be one of:
- RELEASE
- CONDITIONAL RELEASE
- NO RELEASE

Criteria from the assessment:
- RELEASE: no critical/high defects open and risk is acceptable
- CONDITIONAL RELEASE: may release with conditions, fixes, or stakeholder sign-off
- NO RELEASE: critical defects, data integrity issues, or security vulnerabilities remain unresolved

---

## 6. Required Submission Package

The final submission package must contain these folders/files:
- README.md
- test-cases/
- e2e/
- automation/
- api/
- defects/
- reports/
- performance/
- security/
- final-report/
- AI-Usage-and-Verification.md

The assessment explicitly requires these artifacts as part of the final submission package.

---

## 7. AI Usage Requirements

AI tools are permitted, including ChatGPT, Claude, Cursor, Copilot, and similar tools.

Required AI usage handling:
- Use AI as an accelerator only.
- Validate all AI output against the real application.
- Include an AI Usage & Verification section in the final submission.
- Document what AI output was accepted or rejected.
- Record the verification steps that confirm or refute AI suggestions.

---

## 8. Step-by-Step Execution Plan

### Phase 0: Setup and environment preparation
1. Confirm the current assessment workspace and files.
2. Locate the assessment PDF and confirm the document is the source of truth.
3. Confirm the live environment target: manage.tealvue.in.
4. Retrieve the login credentials provided by email.
5. Verify the environment is the authorized environment and not an unrelated system.
6. Prepare a working structure for the final submission package.

Discovery requirement:
- All target URLs, app pages, user roles, permissions, workflows, and data states must be discovered from the live application and not assumed.

### Phase 1: Initial application exploration
1. Log in with the provided credentials.
2. Explore the application without immediately writing test cases.
3. Map the major modules, navigation paths, permissions, and business workflows.
4. Identify likely critical business flows, especially ones involving project, sprint, tasks, time log, release management, and issue tracking.
5. Note areas where behavior is unclear and record these as requirement questions rather than defects unless evidence is sufficient.
6. Capture screenshots and basic observations for key pages and entry points.

Output to create:
- Initial app map
- Candidate risk areas
- Candidate workflow candidates for E2E and exploratory testing

### Phase 2: Risk-based test planning
1. Identify the highest-risk business processes and cross-module dependencies.
2. Prioritize workflows involving data integrity, permissions, modifications, and release lifecycle.
3. Define the most important positive, negative, and recovery scenarios.
4. Identify border cases for validation, including required fields, numeric limits, date handling, and status transitions.
5. Define which flows are best for E2E automation and which are best for exploratory/manual coverage.

Output to create:
- Prioritized test plan
- Risk-based scope
- Initial list of candidate regression and automation scenarios

### Phase 3: Functional and exploratory testing execution
1. Execute representative positive scenarios for core business actions.
2. Test invalid inputs and negative paths.
3. Validate required fields, format restrictions, special characters, max length, and boundary-adjacent values.
4. Test state transitions for CRUD operations and status changes.
5. Check error messages, empty states, and recovery flows after failures.
6. Test navigation and session behaviors, including refresh, back/forward, direct URL access, multi-tab usage, and logout/expiry scenarios.
7. Run exploratory test charters and follow suspicious behavior.
8. Record observations with evidence.

For each finding:
- Confirm if it is a defect, requirement question, or observation.
- If it is a defect, record evidence and create a defect entry in the required format.

### Phase 4: E2E workflow validation
1. Design at least one complete end-to-end business journey spanning multiple modules.
2. Execute the workflow from start to finish using the real application.
3. Confirm whether data is consistent across modules and lifecycle stages.
4. Verify sprint/task/release/reporting/audit relationships.
5. Test at least one failure/recovery scenario during the workflow.
6. Document cross-module inconsistencies or data mismatches.
7. Capture evidence for all observations and defects.

Required E2E outputs:
- E2E journey documentation
- Screenshots or traces for the workflow
- Notes on consistency and failure-recovery checks

### Phase 5: API and data validation
1. Inspect HTTP responses and status codes for representative actions.
2. Validate schema shape, field names, types, and values.
3. Validate authentication failures: missing, expired, and invalid tokens.
4. Validate authorization failures: cross-user and cross-role access checks.
5. Test invalid IDs, missing required fields, malformed payloads, and duplicate/retry scenarios.
6. Check whether retrying after a timeout creates duplicate data or stale/inconsistent records.
7. Compare UI-visible data and API data for consistency.
8. Verify deleted records do not reappear and that changes persist correctly.

Evidence requirement:
- API responses and supporting screenshots/logs should be preserved where applicable.

### Phase 6: Automation planning and implementation
1. Select an automation framework and language appropriate for the app.
2. Build a maintainable E2E suite with reusable helpers and stable selectors.
3. Prioritize business-critical flows and positive/negative path coverage.
4. Implement explicit waits and synchronization for async behavior, dynamic content, and loading states.
5. Ensure test isolation so tests do not depend on prior tests.
6. Add failure handling that captures screenshots, logs, or traces.
7. Write a README with setup and execution instructions.
8. Keep automation focused on real business outcomes rather than element visibility alone.

Important:
- This stage must not be treated as a superficial script.
- The automation work should be maintainable and reliable.

### Phase 7: Extended automation run (mandatory)
1. Execute the automation suite continuously for more than 30 minutes.
2. Record start and end timestamps.
3. Capture pass/fail/skip counts.
4. Identify flaky or intermittent tests.
5. Document root cause for each unique failure.
6. Classify failures as app defect, automation defect, or environment issue.
7. Review logs, screenshots, and traces for evidence.
8. If issues arise, diagnose whether they originate in test design, environment, or the app itself.

This run is a required part of the assessment and must be reported in the automation results section.

### Phase 8: Security and authorization testing
1. Validate invalid login and logout flows.
2. Test protected page access after session expiry or logout.
3. Check that tokens are not exposed via URL.
4. Verify role-based access enforcement.
5. Attempt horizontal access control manipulation using alternate user IDs or manipulated URLs/APIs.
6. Attempt vertical privilege check scenarios to confirm lower-privileged users cannot reach higher-privileged features.
7. Review browser storage, API responses, and URLs for sensitive data exposure.
8. Document any security issue only if it is supported by evidence and not based on speculation.

Do not perform:
- Brute force attacks
- Denial-of-service tests
- Destructive security testing

### Phase 9: Performance and reliability strategy
1. Define a realistic performance test strategy based on the app and environment.
2. Create specific test scenarios for load, stress, spike, and endurance.
3. Define key metrics: expected users, RPS, p50/p95/p99 latency, and error rate at normal and peak load.
4. Identify failure modes such as timeouts, 4xx/5xx responses, retry storms, partial failures, and dependency failures.
5. Execute only within a controlled environment and only if authorized.
6. Document the strategy and any results or limitations clearly.

If not executed:
- State the reason explicitly and document the limitation.

### Phase 10: Defect triage and evidence handling
1. Review all findings and classify them appropriately.
2. For each confirmed defect, create a defect record in the required format.
3. For each potential issue, document the uncertainty and the required next investigation.
4. For each requirement question, record the exact unclear expectation and the business clarification needed.
5. For each observation or environment issue, label it clearly.
6. Ensure every defect contains reproducible evidence.

Defect reporting must include:
- Defect ID
- Title
- Environment
- Steps
- Test data
- Expected / Actual
- Severity / Priority
- Frequency
- Evidence
- Impact

### Phase 11: Production investigation scenario
1. Investigate the reported intermittent issue where task updates do not persist.
2. Check browser/API requests and responses.
3. Review console errors and update acknowledgements.
4. Evaluate concurrency, lost-update risk, and duplicate writes.
5. Check cache/state behavior and partial writes.
6. Review infrastructure concerns such as load balancer routing, container recycling, or dependency failures.
7. Classify the root cause as app defect, automation defect, environment issue, test-data issue, or infrastructure issue.
8. Decide whether the escalation trigger is rollback, disable feature, escalate, or monitor.

This should be documented with a clear classification and evidence trail.

### Phase 12: Final report preparation
1. Compile the evidence and findings from manual testing, E2E, API validation, automation, security, and performance.
2. Produce all required sections in the final report.
3. Include an AI Usage & Verification section.
4. Provide a release recommendation with supporting evidence.
5. State known gaps and untested areas with reasons.
6. Include the final conclusion based on actual findings only.

Minimum required report sections:
- Executive Summary
- Test Strategy
- Functional / E2E Results
- API & Data Results
- Automation Results
- Security Results
- Performance Assessment
- Defects
- Risks & Known Gaps
- AI Usage & Verification
- Release Recommendation

### Phase 13: Submission packaging
1. Create the required submission folders and files.
2. Place artifacts in the correct structure:
   - README.md
   - test-cases/
   - e2e/
   - automation/
   - api/
   - defects/
   - reports/
   - performance/
   - security/
   - final-report/
   - AI-Usage-and-Verification.md
3. Ensure all outputs are organized and referenced clearly.
4. Validate that the package matches the assessment’s specified structure.
5. Finalize the submission only after confirming that all required evidence and report sections are present.

---

## 9. Restrictions and Things We Must Not Do

The assessment explicitly prohibits:
- Fabricating defects, results, screenshots, logs, or automation reports
- Creating defects to inflate counts
- Running brute force, denial-of-service, or destructive security tests
- Running high-volume unauthorized load testing on the shared environment
- Corrupting, deleting, or damaging shared test data or environment
- Using unrelated systems or credentials outside those provided
- Assuming behavior that is not verified in the live application
- Claiming a test passed unless it has actually been executed and evidenced

---

## 10. Practical Execution Notes

- Do not start automation before the business workflow and risk areas are understood.
- Do not rely on assumptions; confirm actual application behavior from the live app.
- Prefer meaningful coverage and evidence over quantity of test cases.
- Maintain a distinction between:
  - Confirmed defect
  - Potential issue
  - Requirement question
  - Observation / environment issue / automation issue
- Every confirmed defect must be supported by evidence.
- Every final report statement must be grounded in observed data and actual execution.

---

## 11. Completion Criteria

The assessment is complete only when all of the following are satisfied:
- The live application has been explored and mapped
- At least one meaningful E2E workflow has been documented and validated
- Functional, exploratory, and API/data testing have been executed as appropriate
- Automation has been implemented and run for more than 30 minutes
- Security, performance, and UI checks have been considered according to the assessment
- Defects are reported with evidence and the correct classification
- Final report includes all required sections and a release recommendation
- AI usage and verification are documented
- The required submission package has been assembled
- The final output adheres to the assessment’s restrictions and evidence-based requirements

This plan is intentionally structured as a practical follow-through from start to finish, without inventing behavior or results.
