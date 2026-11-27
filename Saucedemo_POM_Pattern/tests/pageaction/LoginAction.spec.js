const {LoginObjectClass} = require("../pageobject/LoginObject.spec.js")

class LoginPageAction extends LoginObjectClass {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {
    super(page, expect);
  }

  async enterUsername(username) {
    await this.username.scrollIntoViewIfNeeded();
    await this.username.fill(username);
    await this.page.waitForTimeout(1000);
  }

  async enterPassword(password) {
    await this.password.scrollIntoViewIfNeeded();
    await this.password.fill(password);
    await this.page.waitForTimeout(1000);
  }

  async clickLogin() {
    await this.loginButton.scrollIntoViewIfNeeded();
    await this.loginButton.click();
    await this.page.waitForTimeout(1000);
  }

  async openMenu() {
    await this.openMenuButton.click();
    await this.page.waitForTimeout(1000);
  }

  async logout() {
    await this.logoutLink.click();
    await this.page.waitForTimeout(1000);
  }
}

module.exports = { LoginPageAction };