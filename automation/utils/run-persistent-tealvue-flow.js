const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { DashboardPage } = require('../pages/DashboardPage');
const { ProjectsPage } = require('../pages/ProjectsPage');
const { SprintPlanningPage } = require('../pages/SprintPlanningPage');
const { TaskManagementPage } = require('../pages/TaskManagementPage');

const profileDir = path.resolve(__dirname, '..', '..', 'playwright', '.auth', 'tealvue-profile');
const storageFile = path.resolve(__dirname, '..', '..', 'playwright', '.auth', 'tealvue-auth.json');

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

(async () => {
  fs.mkdirSync(path.dirname(profileDir), { recursive: true });

  const context = await chromium.launchPersistentContext(profileDir, {
    headless: false,
    viewport: { width: 1440, height: 1200 },
    ignoreHTTPSErrors: true,
  });

  const page = context.pages()[0] || await context.newPage();

  try {
    await page.goto('https://manage.tealvue.in/login', { waitUntil: 'domcontentloaded' });

    const loginForm = page.locator('input[type="email"], input[name*="email"], input#email');
    const requiresLogin = await loginForm.count();

    if (requiresLogin > 0) {
      console.log('TealVue persistent profile is not authenticated. Please log in manually in the opened browser window.');
      console.log('After successful login, this script will continue using the same persistent profile.');

      await page.waitForFunction(() => {
        const url = window.location.href;
        return /dashboard|projects|backlog|sprints-projects/i.test(url) || document.body.innerText.toLowerCase().includes('dashboard');
      }, { timeout: 600000 });
    }

    const currentUrl = page.url();
    if (/\/login/i.test(currentUrl)) {
      throw new Error('No authenticated TealVue session was detected in the persistent profile.');
    }

    await page.goto('https://manage.tealvue.in/dashboard', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle');

    await context.storageState({ path: storageFile });

    const dashboardPage = new DashboardPage(page);
    const projectsPage = new ProjectsPage(page);
    const sprintPage = new SprintPlanningPage(page);
    const taskPage = new TaskManagementPage(page);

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

    console.log('PLAYWRIGHT_PERSISTENT_FLOW: PASS');
    console.log(JSON.stringify({ project: PROJECT, sprint: SPRINT, tasks: TASK, dashboard: DASHBOARD, performance: PERFORMANCE }, null, 2));
  } catch (error) {
    console.error('PLAYWRIGHT_PERSISTENT_FLOW: FAIL');
    console.error(error.message || error);
    process.exitCode = 1;
  } finally {
    console.log('Profile directory:', profileDir);
    console.log('Storage state path:', storageFile);
    console.log('Browser remains open for the same persistent session. Close it when finished.');
    // Keep the browser open so the user can inspect the active profile or continue the session manually.
    await new Promise(() => {});
  }
})();
