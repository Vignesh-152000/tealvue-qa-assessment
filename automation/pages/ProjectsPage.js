const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ProjectsPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /^Projects$/i });
    this.searchBox = page.getByPlaceholder('Search projects by name, key, owner...');
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.newProjectButton = page.getByRole('button', { name: 'New Project' });
  }

  async open() {
    await this.goto('/projects');
    await this.heading.waitFor({ state: 'visible', timeout: 20000 });
  }

  async openProjectCard(projectName) {
    const projectCard = this.page.getByRole('button', { name: new RegExp(projectName, 'i') }).first();
    await projectCard.waitFor({ state: 'visible', timeout: 20000 });
    await projectCard.click();
    return projectCard;
  }

  async expectProjectMetadata({ name, key, status, owner, tasks, progress, issues }) {
    const card = this.page.getByRole('button', { name: new RegExp(name, 'i') }).first();
    await card.waitFor({ state: 'visible', timeout: 20000 });
    await expect(card).toContainText(name);
    await expect(card).toContainText(key);
    await expect(card).toContainText(status);
    await expect(card).toContainText(owner);
    await expect(card).toContainText(String(tasks));
    await expect(card).toContainText(String(progress));
    await expect(card).toContainText(String(issues));
  }
}

module.exports = { ProjectsPage };
