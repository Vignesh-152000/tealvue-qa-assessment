class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async waitForLoadedState() {
    await this.page.waitForLoadState('networkidle');
  }

  async expectTextVisible(text) {
    await this.page.getByText(text, { exact: false }).first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async screenshotOnFailure(testInfo, name) {
    if (testInfo && testInfo.outputPath) {
      await this.page.screenshot({ path: testInfo.outputPath.replace(/\.png$/, `-${name}.png`), fullPage: true });
    }
  }
}

module.exports = { BasePage };
