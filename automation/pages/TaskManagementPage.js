const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class TaskManagementPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /^Task Management$/i });
    this.searchProjects = page.getByPlaceholder('Search projects...');
    this.filter = page.getByText('All Projects');
    this.addTaskButton = page.getByRole('button', { name: /Add Task/i });
  }

  async open() {
    await this.goto('/backlog');
    await this.heading.waitFor({ state: 'visible', timeout: 20000 });
  }

  async expectProjectTaskSummary(projectName, { totalTasks, inProgress, completed, notStarted }) {
    const row = this.page.locator('tr', { hasText: projectName }).first();
    await row.waitFor({ state: 'visible', timeout: 20000 });
    await expect(row).toContainText(projectName);
    await expect(row).toContainText(String(totalTasks));
    await expect(row).toContainText(String(inProgress));
    await expect(row).toContainText(String(completed));
    await expect(row).toContainText(String(notStarted));
  }
}

module.exports = { TaskManagementPage };
