const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../pages/DashboardPage');
const { ProjectsPage } = require('../pages/ProjectsPage');
const { SprintPlanningPage } = require('../pages/SprintPlanningPage');
const { TaskManagementPage } = require('../pages/TaskManagementPage');

const PROJECT = {
  name: 'Refactor_Mobile',
  key: 'PC_007',
  status: 'Planning',
  owner: 'Jeyakrishna S',
};

const SPRINT = { activeSprints: 1, completedSprints: 0 };
const TASK = { totalTasks: 3, inProgress: 2, completed: 0, notStarted: 0 };
const DASHBOARD = {
  activeProjects: 1,
  tasks: 3,
  totalSprints: 1,
  totalReleases: 0,
};
const PERFORMANCE = {
  projectName: 'Refactor_Mobile',
  tasks: 3,
  completion: '0%',
  issues: 2,
};

test.describe('TealVue project-to-task dashboard workflow', () => {
  test('validates project, sprint, task, and dashboard consistency', async ({ page }, testInfo) => {
    const dashboardPage = new DashboardPage(page);
    const projectsPage = new ProjectsPage(page);
    const sprintPage = new SprintPlanningPage(page);
    const taskPage = new TaskManagementPage(page);

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/dashboard|projects|backlog|sprints-projects/);
    await dashboardPage.heading.waitFor({ state: 'visible', timeout: 20000 });
    await dashboardPage.expectSummaryValues(DASHBOARD);

    await projectsPage.open();
    await projectsPage.expectProjectMetadata({
      name: PROJECT.name,
      key: PROJECT.key,
      status: PROJECT.status,
      owner: PROJECT.owner,
      tasks: TASK.totalTasks,
      progress: 0,
      issues: PERFORMANCE.issues,
    });

    await sprintPage.open();
    await sprintPage.expectProjectSprintSummary(PROJECT.name, SPRINT);

    await taskPage.open();
    await taskPage.expectProjectTaskSummary(PROJECT.name, TASK);

    await dashboardPage.open();
    await dashboardPage.expectProjectPerformanceRow({
      projectName: PERFORMANCE.projectName,
      tasks: PERFORMANCE.tasks,
      completion: PERFORMANCE.completion,
      issues: PERFORMANCE.issues,
    });

    await expect(page.getByText('Refactor_Mobile', { exact: false }).first()).toBeVisible();
    await expect(page.getByText('PC_007', { exact: true })).toBeVisible();
    await expect(page.getByText('Planning', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('1', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('0%', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('2', { exact: true }).first()).toBeVisible();

    await testInfo.attach('workflow-summary', {
      body: JSON.stringify({
        project: PROJECT,
        sprint: SPRINT,
        tasks: TASK,
        dashboard: DASHBOARD,
        performance: PERFORMANCE,
      }, null, 2),
      contentType: 'application/json',
    });
  });
});
