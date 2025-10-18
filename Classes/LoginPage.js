import fs from 'fs';
import { savePageSnapshot } from '../utils/artifacts.js';

export default class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    // Visible on the app after successful login; used as a reliable success indicator
    this.adminMenu = page.locator('//span[text()="Admin"]');
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); // Replace URL
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    // Validate that login succeeded by waiting for a stable post-login UI element.
    // The repository's page objects use the sidebar/menu item `//span[text()="Admin"]`
    // as an indicator that we've reached the authenticated area (see Classes/NewUser.js,
    // Classes/SearchUser.js which click this element after login).
    try {
      await this.adminMenu.waitFor({ state: 'visible', timeout: 7000 });
      // success: admin menu visible
      return true;
    } catch (err) {
      // Attempt to capture a visible error message from the login page, if any
      const errorSelectors = [
        'p.oxd-text--error',
        '.oxd-input-field-error-message',
        "//div[contains(@class,'oxd-alert-content')]",
      ];

      for (const sel of errorSelectors) {
        const locator = this.page.locator(sel);
        try {
          if (await locator.count() > 0) {
            const txt = (await locator.first().textContent()) || '';
            // capture artifacts for debugging
            const { screenshotPath, htmlPath } = await savePageSnapshot(this.page, 'login-failure');
            throw new Error(`Login failed: ${txt.trim()} (screenshot: ${screenshotPath}, html: ${htmlPath})`);
          }
        } catch (e) {
          // ignore selector wait errors and continue to next
        }
      }

      // If we couldn't find a descriptive error message, save artifacts and throw a generic one.
      const { screenshotPath, htmlPath } = await savePageSnapshot(this.page, 'login-failure');
      throw new Error(`Login failed: authenticated UI (Admin menu) not visible after login. (screenshot: ${screenshotPath}, html: ${htmlPath})`);
    }
  }
}




