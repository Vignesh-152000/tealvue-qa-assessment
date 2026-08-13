const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class SprintPlanningPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /Sprint Planning/i });
    this.searchProjects = page.getByPlaceholder('Search projects...');
    this.createSprintButton = page.getByRole('button', { name: /Create Sprint/i });
  }

  async open() {
    await this.goto('/sprints-projects');
    await this.heading.waitFor({ state: 'visible', timeout: 20000 });
  }

  async expectProjectSprintSummary(projectName, { activeSprints, completedSprints }) {
    const row = this.page.locator('tr', { hasText: projectName }).first();
    await row.waitFor({ state: 'visible', timeout: 20000 });
    await expect(row).toContainText(projectName);
    await expect(row).toContainText(String(activeSprints));
    await expect(row).toContainText(String(completedSprints));
  }
}

module.exports = { SprintPlanningPage };
