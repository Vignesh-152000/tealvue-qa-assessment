const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /dashboard/i, exact: false });
    this.welcomeText = page.getByText(/welcome back/i);
    this.summaryCards = {
      users: page.getByText('Users').locator('..'),
      activeProjects: page.getByText('Active Projects').locator('..'),
      tasks: page.getByText('Tasks').locator('..'),
      totalSprints: page.getByText('Total Sprints').locator('..'),
      totalReleases: page.getByText('Total Releases').locator('..'),
    };
    this.projectPerformanceTable = page.locator('table').filter({ hasText: 'Project Performance' }).first();
  }

  async open() {
    await this.goto('/dashboard');
    await this.heading.waitFor({ state: 'visible', timeout: 20000 });
  }

  async expectSummaryValues({ activeProjects, tasks, totalSprints, totalReleases }) {
    await this.page.getByText('Active Projects', { exact: true }).first().waitFor({ state: 'visible', timeout: 15000 });
    await this.page.getByText(String(activeProjects), { exact: true }).first().waitFor({ state: 'visible', timeout: 15000 });
    await this.page.getByText(String(tasks), { exact: true }).first().waitFor({ state: 'visible', timeout: 15000 });
    await this.page.getByText(String(totalSprints), { exact: true }).first().waitFor({ state: 'visible', timeout: 15000 });
    await this.page.getByText(String(totalReleases), { exact: true }).first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async expectProjectPerformanceRow({ projectName, tasks, completion, issues }) {
    const row = this.page.locator('tr').filter({ hasText: projectName }).first();
    await row.waitFor({ state: 'visible', timeout: 15000 });
    await expect(row).toContainText(projectName);
    await expect(row).toContainText(String(tasks));
    await expect(row).toContainText(String(completion));
    await expect(row).toContainText(String(issues));
  }
}

module.exports = { DashboardPage };
