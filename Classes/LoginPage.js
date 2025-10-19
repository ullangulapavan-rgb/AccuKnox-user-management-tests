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
    await this.page.evaluate(() => localStorage.clear());
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

   
  }
}




