const { test: base } = require('@playwright/test');

const test = base.extend({
  tealvuePages: async ({ page }, use) => {
    await use({ page });
  },
});

module.exports = { test };
